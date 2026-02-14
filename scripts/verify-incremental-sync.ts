
import fs from 'fs';
import path from 'path';
import { syncLeadsFromUpstream, getLeadsSyncMeta } from '../lib/server/data-store';

// Mock environment variables if needed, or ensure .env is loaded
// For this script, we might want to rely on the actual environment or mock the fetch
// Since we can't easily mock fetch in this environment without jest/vitest setup, 
// we will run a "dry run" if possible or just observe the side effects.

// However, to truly verify "incremental" without waiting for upstream changes, 
// we can manipulate the metadata file.

const META_FILE = path.join(process.cwd(), 'data', 'leads-meta.json');

async function runVerification() {
    console.log("Starting Incremental Sync Verification...");

    // 1. Check if we have metadata. If not, we can't test incremental.
    if (!fs.existsSync(META_FILE)) {
        console.log("No existing metadata found. Performing initial full sync...");
        await syncLeadsFromUpstream();
    }

    // 2. Read current meta
    const metaBefore = getLeadsSyncMeta();
    console.log("Meta before sync:", metaBefore);

    if (!metaBefore) {
        console.error("Failed to read metadata even after initial sync attempt.");
        return;
    }

    // 3. Trigger Sync
    // The code logic says: if meta.syncedAt exists, it does incremental.
    console.log("Triggering incremental sync...");
    const result = await syncLeadsFromUpstream();

    console.log("Sync Result:", result);

    // 4. Verify
    // In a true incremental sync with no changes upstream, pagesFetched should be small (1).
    // records fetched might be 0 or small.

    if (result.pagesFetched < 5) {
        console.log("PASS: Pages fetched is small (" + result.pagesFetched + "), indicating incremental sync.");
    } else {
        console.log("WARN: Pages fetched is large (" + result.pagesFetched + "). Did it do a full sync?");
    }

    if (result.totalRecords >= metaBefore.totalRecords) {
        console.log("PASS: Total records count is maintained or increased.");
    } else {
        console.error("FAIL: Total records count decreased unexpectedly.");
    }
}

runVerification().catch(console.error);
