import fs from "fs"
import path from "path"
import { getLeadId } from "./lead-utils"

type JsonRecord = Record<string, any>
type DataSourceType = "cache" | "snapshot" | "none"

const ROOT_DIR = process.cwd()
const DATA_DIR = path.join(ROOT_DIR, "data")

const LEADS_CACHE_FILE = path.join(DATA_DIR, "leads.json")
const LEADS_META_FILE = path.join(DATA_DIR, "leads-meta.json")
const INTERACTIONS_CACHE_FILE = path.join(DATA_DIR, "interactions.json")
const INTERACTIONS_META_FILE = path.join(DATA_DIR, "interactions-meta.json")

const LEADS_SNAPSHOT_PREFIX = "user-pre-approved_"
const INTERACTIONS_SNAPSHOT_PREFIX = "lead-interaction_"

export interface DataLoadResult {
  records: JsonRecord[]
  source: DataSourceType
  sourceFile: string | null
  updatedAt: string | null
}

export interface LeadsSyncMeta {
  syncedAt: string
  upstreamUrl: string
  totalRecords: number
  pageSize: number
  pagesFetched: number
}

export interface LeadsSyncResult {
  syncedAt: string
  totalRecords: number
  pageSize: number
  pagesFetched: number
  upstreamUrl: string
  cacheFile: string
}

export interface LeadsDataMeta {
  source: DataSourceType
  sourceFile: string | null
  updatedAt: string | null
  lastSyncedAt: string | null
  upstreamUrl: string
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "")
}

function parsePositiveInt(value: unknown): number | null {
  const parsed = Number(value)
  if (!Number.isFinite(parsed) || parsed < 0) return null
  return Math.floor(parsed)
}

function readJsonFile(filePath: string): unknown | null {
  if (!fs.existsSync(filePath)) return null

  try {
    const content = fs.readFileSync(filePath, "utf8")
    return JSON.parse(content)
  } catch {
    return null
  }
}

function readJsonArray(filePath: string): JsonRecord[] | null {
  const payload = readJsonFile(filePath)
  if (Array.isArray(payload)) return payload as JsonRecord[]
  return null
}

function getUpdatedAt(filePath: string): string | null {
  try {
    return fs.statSync(filePath).mtime.toISOString()
  } catch {
    return null
  }
}

function getLatestSnapshotPath(prefix: string): string | null {
  const candidates = fs
    .readdirSync(ROOT_DIR)
    .filter((name) => name.startsWith(prefix) && name.endsWith(".json"))
    .map((name) => path.join(ROOT_DIR, name))
    .sort((a, b) => {
      try {
        return fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs
      } catch {
        return 0
      }
    })

  return candidates[0] ?? null
}

function writeJsonAtomic(filePath: string, payload: unknown) {
  ensureDataDir()
  const tempPath = `${filePath}.tmp`
  fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), "utf8")
  fs.renameSync(tempPath, filePath)
}

function extractResults(payload: any): JsonRecord[] {
  if (Array.isArray(payload)) return payload as JsonRecord[]
  if (Array.isArray(payload?.response?.results)) return payload.response.results as JsonRecord[]
  if (Array.isArray(payload?.results)) return payload.results as JsonRecord[]
  if (Array.isArray(payload?.data)) return payload.data as JsonRecord[]
  return []
}

function extractRemaining(payload: any): number {
  return (
    parsePositiveInt(payload?.response?.remaining) ??
    parsePositiveInt(payload?.remaining) ??
    0
  )
}

async function fetchLeadsPage(params: {
  upstreamUrl: string
  cursor: number
  pageSize: number
  apiToken?: string
  headers: HeadersInit
  constraints?: any[]
}): Promise<{ records: JsonRecord[]; remaining: number }> {
  const endpoint = new URL(params.upstreamUrl)
  endpoint.searchParams.set("cursor", String(params.cursor))
  endpoint.searchParams.set("limit", String(params.pageSize))
  if (params.apiToken) endpoint.searchParams.set("api_token", params.apiToken)
  if (params.constraints) endpoint.searchParams.set("constraints", JSON.stringify(params.constraints))

  const response = await fetch(endpoint.toString(), {
    method: "GET",
    headers: params.headers,
    cache: "no-store",
  })

  if (!response.ok) {
    const errorBody = await response.text()
    throw new Error(`Upstream API request failed (${response.status}): ${errorBody.slice(0, 160)}`)
  }

  const payload = await response.json()
  return {
    records: extractResults(payload),
    remaining: extractRemaining(payload),
  }
}

function loadCachedOrSnapshot(cacheFile: string, snapshotPrefix: string): DataLoadResult {
  const cached = readJsonArray(cacheFile)
  if (cached) {
    return {
      records: cached,
      source: "cache",
      sourceFile: cacheFile,
      updatedAt: getUpdatedAt(cacheFile),
    }
  }

  const snapshotPath = getLatestSnapshotPath(snapshotPrefix)
  if (snapshotPath) {
    const records = readJsonArray(snapshotPath) ?? []
    return {
      records,
      source: "snapshot",
      sourceFile: snapshotPath,
      updatedAt: getUpdatedAt(snapshotPath),
    }
  }

  return {
    records: [],
    source: "none",
    sourceFile: null,
    updatedAt: null,
  }
}


// In-memory cache to avoid reading 50MB+ files on every request
let leadsCache: DataLoadResult | null = null
let interactionsCache: DataLoadResult | null = null

function getCachedData(
  cacheVar: DataLoadResult | null,
  cacheFile: string,
  snapshotPrefix: string
): { data: DataLoadResult; hit: boolean } {
  // 1. Check if we have a valid cache in memory
  if (cacheVar && cacheVar.sourceFile) {
    const currentMtime = getUpdatedAt(cacheVar.sourceFile)
    // If file hasn't changed since we loaded it, return cached
    if (currentMtime === cacheVar.updatedAt) {
      return { data: cacheVar, hit: true }
    }
  }

  // 2. Load from disk
  const newData = loadCachedOrSnapshot(cacheFile, snapshotPrefix)
  return { data: newData, hit: false }
}

export function loadLeadsData(): DataLoadResult {
  const result = getCachedData(leadsCache, LEADS_CACHE_FILE, LEADS_SNAPSHOT_PREFIX)
  if (!result.hit) {
    leadsCache = result.data
    // console.log(`[DataStore] Leads cache updated from ${leadsCache.source} (${leadsCache.records.length} records)`)
  }
  return leadsCache!
}

export function loadInteractionsData(): DataLoadResult {
  const result = getCachedData(interactionsCache, INTERACTIONS_CACHE_FILE, INTERACTIONS_SNAPSHOT_PREFIX)
  if (!result.hit) {
    interactionsCache = result.data
    // console.log(`[DataStore] Interactions cache updated from ${interactionsCache.source} (${interactionsCache.records.length} records)`)
  }
  return interactionsCache!
}

export function getLeadsSyncMeta(): LeadsSyncMeta | null {
  const payload = readJsonFile(LEADS_META_FILE)
  if (!payload || typeof payload !== "object") return null

  const candidate = payload as Partial<LeadsSyncMeta>
  if (
    typeof candidate.syncedAt === "string" &&
    typeof candidate.upstreamUrl === "string" &&
    typeof candidate.totalRecords === "number" &&
    typeof candidate.pageSize === "number" &&
    typeof candidate.pagesFetched === "number"
  ) {
    return candidate as LeadsSyncMeta
  }

  return null
}

export function getInteractionsSyncMeta(): LeadsSyncMeta | null {
  const payload = readJsonFile(INTERACTIONS_META_FILE)
  if (!payload || typeof payload !== "object") return null

  const candidate = payload as Partial<LeadsSyncMeta>
  if (
    typeof candidate.syncedAt === "string" &&
    typeof candidate.upstreamUrl === "string" &&
    typeof candidate.totalRecords === "number" &&
    typeof candidate.pageSize === "number" &&
    typeof candidate.pagesFetched === "number"
  ) {
    return candidate as LeadsSyncMeta
  }

  return null
}

export function getLeadsDataMeta(loadResult?: DataLoadResult): LeadsDataMeta {
  const dataResult = loadResult ?? loadLeadsData()
  const syncMeta = getLeadsSyncMeta()

  return {
    source: dataResult.source,
    sourceFile: dataResult.sourceFile,
    updatedAt: dataResult.updatedAt,
    lastSyncedAt: syncMeta?.syncedAt ?? null,
    upstreamUrl: syncMeta?.upstreamUrl ?? normalizeUrl(process.env.LEADS_UPSTREAM_BASE_URL || "https://lenddoo.com/api/1.1"),
  }
}

export async function syncLeadsFromUpstream(): Promise<LeadsSyncResult> {
  const upstreamBase = normalizeUrl(process.env.LEADS_UPSTREAM_BASE_URL || "https://lenddoo.com/api/1.1")
  const objectName = process.env.LEADS_UPSTREAM_OBJECT || "user-pre-approved"
  const pageSize = Math.max(1, Math.min(500, parsePositiveInt(process.env.LEADS_UPSTREAM_PAGE_SIZE) ?? 100))
  const maxPages = Math.max(1, Math.min(2000, parsePositiveInt(process.env.LEADS_UPSTREAM_MAX_PAGES) ?? 500))
  const concurrency = Math.max(1, Math.min(20, parsePositiveInt(process.env.LEADS_UPSTREAM_CONCURRENCY) ?? 8))
  const apiToken = process.env.LEADS_UPSTREAM_API_TOKEN
  const bearerToken = process.env.LEADS_UPSTREAM_BEARER_TOKEN

  const upstreamUrl = `${upstreamBase}/obj/${objectName}`
  const headers: HeadersInit = { Accept: "application/json" }
  if (bearerToken) headers.Authorization = `Bearer ${bearerToken}`

  // Check for existing data to determine if we can do an incremental sync
  const lastSyncMeta = getLeadsSyncMeta()
  const existingRecords = readJsonArray(LEADS_CACHE_FILE) || []
  let isIncremental = false
  let constraints: any[] | undefined = undefined

  if (lastSyncMeta?.syncedAt && existingRecords.length > 0) {
    const lastSyncDate = new Date(lastSyncMeta.syncedAt)
    // Go back 10 minutes to cover any clock skew or long running syncs
    lastSyncDate.setMinutes(lastSyncDate.getMinutes() - 10)

    constraints = [{
      key: "Modified Date",
      constraint_type: "greater than",
      value: lastSyncDate.toISOString()
    }]
    isIncremental = true
    console.log(`[DataStore] Starting incremental sync since ${lastSyncDate.toISOString()}`)
  } else {
    console.log(`[DataStore] Starting full sync`)
  }

  const fetchedRecords: JsonRecord[] = []
  let pagesFetched = 0

  // First page gives remaining count, then we fetch subsequent pages concurrently.
  const firstPage = await fetchLeadsPage({
    upstreamUrl,
    cursor: 0,
    pageSize,
    apiToken,
    headers,
    constraints,
  })

  fetchedRecords.push(...firstPage.records)
  pagesFetched += 1

  const estimatedTotal = firstPage.records.length + firstPage.remaining
  // If incremental, we expect far fewer pages, but strictly we enforce the same maxPages limit
  const cappedTotal = Math.min(estimatedTotal, maxPages * pageSize)

  const cursors: number[] = []
  for (let cursor = pageSize; cursor < cappedTotal; cursor += pageSize) {
    cursors.push(cursor)
  }

  let nextIndex = 0
  const pageBuckets: JsonRecord[][] = new Array(cursors.length)

  async function worker() {
    while (nextIndex < cursors.length) {
      const index = nextIndex++
      const cursor = cursors[index]
      const page = await fetchLeadsPage({
        upstreamUrl,
        cursor,
        pageSize,
        apiToken,
        headers,
        constraints,
      })
      pageBuckets[index] = page.records
      pagesFetched += 1
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, cursors.length) }, () => worker())
  await Promise.all(workers)

  for (const bucket of pageBuckets) {
    if (bucket?.length) {
      fetchedRecords.push(...bucket)
    }
  }

  let finalRecords: JsonRecord[] = []

  if (isIncremental) {
    console.log(`[DataStore] Incremental sync fetched ${fetchedRecords.length} updates. Merging...`)
    const leadsMap = new Map<string, JsonRecord>()

    // 1. Index existing records
    for (const record of existingRecords) {
      const id = getLeadId(record)
      if (id) leadsMap.set(id, record)
    }

    // 2. Upsert fetched records
    for (const record of fetchedRecords) {
      const id = getLeadId(record)
      if (id) leadsMap.set(id, record)
    }

    finalRecords = Array.from(leadsMap.values())
  } else {
    if (fetchedRecords.length === 0) {
      // In a full sync, 0 records might be an error or just empty DB. 
      // If logic was right, we'd throw if we expected data. 
      // Keeping original error for safety if truly empty on full sync
      throw new Error("Upstream API returned no lead records during full sync.")
    }
    finalRecords = fetchedRecords
  }

  const syncedAt = new Date().toISOString()
  const meta: LeadsSyncMeta = {
    syncedAt,
    upstreamUrl,
    totalRecords: finalRecords.length,
    pageSize,
    pagesFetched,
  }

  writeJsonAtomic(LEADS_CACHE_FILE, finalRecords)
  writeJsonAtomic(LEADS_META_FILE, meta)

  // Invalidate memory cache so next load picks up changes
  leadsCache = null

  return {
    ...meta,
    cacheFile: LEADS_CACHE_FILE,
  }
}

export async function syncInteractionsFromUpstream(): Promise<LeadsSyncResult> {
  const upstreamBase = normalizeUrl(process.env.LEADS_UPSTREAM_BASE_URL || "https://lenddoo.com/api/1.1")
  // Default to "lead-interaction" if not specified, but usually it should be provided or guessed known
  const objectName = "lead-interaction"
  const pageSize = Math.max(1, Math.min(500, parsePositiveInt(process.env.LEADS_UPSTREAM_PAGE_SIZE) ?? 100))
  const maxPages = Math.max(1, Math.min(2000, parsePositiveInt(process.env.LEADS_UPSTREAM_MAX_PAGES) ?? 500))
  const concurrency = Math.max(1, Math.min(20, parsePositiveInt(process.env.LEADS_UPSTREAM_CONCURRENCY) ?? 8))
  const apiToken = process.env.LEADS_UPSTREAM_API_TOKEN
  const bearerToken = process.env.LEADS_UPSTREAM_BEARER_TOKEN

  const upstreamUrl = `${upstreamBase}/obj/${objectName}`
  const headers: HeadersInit = { Accept: "application/json" }
  if (bearerToken) headers.Authorization = `Bearer ${bearerToken}`

  // Check for existing data to determine if we can do an incremental sync
  const lastSyncMeta = getInteractionsSyncMeta()
  const existingRecords = readJsonArray(INTERACTIONS_CACHE_FILE) || []
  let isIncremental = false
  let constraints: any[] | undefined = undefined

  if (lastSyncMeta?.syncedAt && existingRecords.length > 0) {
    const lastSyncDate = new Date(lastSyncMeta.syncedAt)
    // Go back 10 minutes to cover any clock skew or long running syncs
    lastSyncDate.setMinutes(lastSyncDate.getMinutes() - 10)

    constraints = [{
      key: "Modified Date",
      constraint_type: "greater than",
      value: lastSyncDate.toISOString()
    }]
    isIncremental = true
    console.log(`[DataStore] Starting incremental interactions sync since ${lastSyncDate.toISOString()}`)
  } else {
    console.log(`[DataStore] Starting full interactions sync`)
  }

  const fetchedRecords: JsonRecord[] = []
  let pagesFetched = 0

  // First page gives remaining count, then we fetch subsequent pages concurrently.
  const firstPage = await fetchLeadsPage({
    upstreamUrl,
    cursor: 0,
    pageSize,
    apiToken,
    headers,
    constraints,
  })

  fetchedRecords.push(...firstPage.records)
  pagesFetched += 1

  const estimatedTotal = firstPage.records.length + firstPage.remaining
  const cappedTotal = Math.min(estimatedTotal, maxPages * pageSize)

  const cursors: number[] = []
  for (let cursor = pageSize; cursor < cappedTotal; cursor += pageSize) {
    cursors.push(cursor)
  }

  let nextIndex = 0
  const pageBuckets: JsonRecord[][] = new Array(cursors.length)

  async function worker() {
    while (nextIndex < cursors.length) {
      const index = nextIndex++
      const cursor = cursors[index]
      const page = await fetchLeadsPage({
        upstreamUrl,
        cursor,
        pageSize,
        apiToken,
        headers,
        constraints,
      })
      pageBuckets[index] = page.records
      pagesFetched += 1
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, cursors.length) }, () => worker())
  await Promise.all(workers)

  for (const bucket of pageBuckets) {
    if (bucket?.length) {
      fetchedRecords.push(...bucket)
    }
  }

  let finalRecords: JsonRecord[] = []

  if (isIncremental) {
    console.log(`[DataStore] Incremental interactions sync fetched ${fetchedRecords.length} updates. Merging...`)
    const recordsMap = new Map<string, JsonRecord>()

    // 1. Index existing records
    for (const record of existingRecords) {
      // Interactions usually have _id
      const id = record._id || record.id
      if (id) recordsMap.set(id, record)
    }

    // 2. Upsert fetched records
    for (const record of fetchedRecords) {
      const id = record._id || record.id
      if (id) recordsMap.set(id, record)
    }

    finalRecords = Array.from(recordsMap.values())
  } else {
    // If full sync and 0 records, it might just be empty. 
    // Relaxed check compared to leads.
    finalRecords = fetchedRecords
  }

  const syncedAt = new Date().toISOString()
  const meta: LeadsSyncMeta = {
    syncedAt,
    upstreamUrl,
    totalRecords: finalRecords.length,
    pageSize,
    pagesFetched,
  }

  writeJsonAtomic(INTERACTIONS_CACHE_FILE, finalRecords)
  writeJsonAtomic(INTERACTIONS_META_FILE, meta)

  // Invalidate memory cache
  interactionsCache = null

  return {
    ...meta,
    cacheFile: INTERACTIONS_CACHE_FILE,
  }
}
