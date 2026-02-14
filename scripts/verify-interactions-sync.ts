
import fs from 'fs';
import path from 'path';
import { syncInteractionsFromUpstream, getInteractionsSyncMeta } from '../lib/server/data-store';

const META_FILE = path.join(process.cwd(), 'data', 'interactions-meta.json');

async function runVerification() {
    console.log("Starting Interactions Sync Verification...");

    // 1. Check if we have metadata. If not, perform initial full sync.
    if (!fs.existsSync(META_FILE)) {
        console.log("No existing metadata found. Performing initial full sync...");
        await syncInteractionsFromUpstream();
    }

    // 2. Read current meta
    const metaBefore = getInteractionsSyncMeta();
    console.log("Meta before sync:", metaBefore);

    if (!metaBefore) {
        console.error("Failed to read metadata even after initial sync attempt.");
        return;
    }

    // 3. Trigger Sync
    console.log("Triggering incremental interactions sync...");
    const result = await syncInteractionsFromUpstream();

    console.log("Sync Result:", result);

    // 4. Verify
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
