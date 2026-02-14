const fs = require('fs');
const path = require('path');

// Load env vars
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
        const [key, value] = line.split('=');
        if (key && value) {
            process.env[key.trim()] = value.trim().replace(/^["']|["']$/g, '');
        }
    });
}

const upstreamBase = (process.env.LEADS_UPSTREAM_BASE_URL || "https://lenddoo.com/api/1.1").replace(/\/+$/, "");
// Guessing the object name based on previous patterns
const objectName = "lead-interaction";
const bearerToken = process.env.LEADS_UPSTREAM_BEARER_TOKEN;

async function testInteractions() {
    console.log(`Testing access to object: ${objectName}`);

    const url = `${upstreamBase}/obj/${objectName}?limit=5`;
    console.log(`Fetching: ${url}`);

    const headers = { 'Accept': 'application/json' };
    if (bearerToken) headers['Authorization'] = `Bearer ${bearerToken}`;

    try {
        const response = await fetch(url, { headers });
        if (!response.ok) {
            const text = await response.text();
            console.error(`Status: ${response.status}`);
            console.error(`Body: ${text}`);
            throw new Error(`Failed: ${response.status}`);
        }

        const data = await response.json();
        const results = data.response?.results || data.results || [];
        console.log(`Success! Found ${results.length} records.`);
        if (results.length > 0) {
            console.log('Sample Interaction:', JSON.stringify(results[0], null, 2));
        } else {
            console.log('No records found. Object name might be correct but empty, or incorrect.');
            // Try alternate name just in case
            console.log('Trying mismatch name...');
        }

    } catch (err) {
        console.error('Error:', err.message);
    }
}

testInteractions();
