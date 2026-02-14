import { NextResponse } from "next/server"

import { auth } from "@/auth"
import { syncLeadsFromUpstream } from "@/lib/server/data-store"

export async function POST() {
  try {
    const session = await auth()
    if (!session || !session.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    if (session.user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Forbidden: Admin access only" }, { status: 403 })
    }

    const syncResult = await syncLeadsFromUpstream()

    return NextResponse.json({
      success: true,
      message: "Leads updated from upstream API",
      meta: syncResult,
    })
  } catch (error) {
    console.error("Lead sync failed:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to sync leads from upstream API",
      },
      { status: 502 },
    )
  }
}
