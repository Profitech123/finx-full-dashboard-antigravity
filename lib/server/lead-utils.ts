type JsonRecord = Record<string, any>

function toNumber(value: unknown): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0
  if (typeof value !== "string") return 0

  const cleaned = value.replace(/,/g, "").trim()
  if (!cleaned) return 0

  const parsed = Number(cleaned)
  return Number.isFinite(parsed) ? parsed : 0
}

export function getLeadId(lead: JsonRecord): string {
  return String(lead._id || lead.id || "")
}

export function getLeadName(lead: JsonRecord): string {
  const firstName = String(lead["First Name"] || "").trim()
  const lastName = String(lead["Last Name"] || "").trim()
  const fullName = `${firstName} ${lastName}`.trim()

  if (fullName) return fullName
  return String(lead.Name || lead.name || "Unknown")
}

export function getLeadEmail(lead: JsonRecord): string {
  return String(lead.Email || lead.email || "")
}

export function getLeadPhone(lead: JsonRecord): string {
  return String(lead.Phone || lead["Phone Number"] || lead["Mobile Number"] || "")
}

export function getLeadStatus(lead: JsonRecord): string {
  const applicationStatus = getLeadApplicationStatus(lead)
  const outcome = getLeadOutcome(lead)

  if (outcome === "lost" || applicationStatus === "Not Qualified") {
    return "Unqualified"
  }
  if (outcome === "won" || applicationStatus === "Qualified") {
    return "Qualified"
  }
  if (applicationStatus === "Pending Verification") {
    return "Contacted"
  }

  return "New"
}

export function getLeadSource(lead: JsonRecord): string {
  return String(
    lead["Lead Source"] ||
      lead["Source Admin Panel (Type)"] ||
      lead.Source ||
      "API",
  )
}

export function getLeadAssignedTo(lead: JsonRecord): string {
  return String(lead["CRM Loan Specialist"] || "Unassigned")
}

export function getLeadLoanAmount(lead: JsonRecord): number {
  return toNumber(lead["Loan Amount"] ?? lead["Loan amount"])
}

export function getLeadPropertyValue(lead: JsonRecord): number {
  return toNumber(lead["Property Value"] ?? lead["Property value"])
}

export function getLeadCreatedDate(lead: JsonRecord): string {
  return String(lead["Created Date"] || "")
}

export function getLeadModifiedDate(lead: JsonRecord): string {
  return String(lead["Modified Date"] || "")
}

export function getLeadApplicationStatus(lead: JsonRecord): string {
  return String(lead["Application Status"] || lead.Status || "")
}

export function getLeadCancelationReason(lead: JsonRecord): string {
  return String(lead["Cancelation reason"] || "")
}

export function getLeadPayoutAed(lead: JsonRecord): number {
  return toNumber(lead["Bank Payout (AED)"])
}

export function getLeadOutcome(lead: JsonRecord): "active" | "won" | "lost" {
  const cancelationReason = getLeadCancelationReason(lead).trim()
  const applicationStatus = getLeadApplicationStatus(lead).trim()
  const payoutAed = getLeadPayoutAed(lead)

  if (cancelationReason || applicationStatus === "Not Qualified") {
    return "lost"
  }
  if (payoutAed > 0) {
    return "won"
  }
  return "active"
}

export function getLeadDaysToClose(lead: JsonRecord): number | null {
  const outcome = getLeadOutcome(lead)
  if (outcome === "active") return null

  const created = new Date(getLeadCreatedDate(lead))
  const modified = new Date(getLeadModifiedDate(lead))
  if (Number.isNaN(created.getTime()) || Number.isNaN(modified.getTime())) return null

  const diffMs = modified.getTime() - created.getTime()
  if (diffMs < 0) return null

  return Math.round(diffMs / (24 * 60 * 60 * 1000))
}
