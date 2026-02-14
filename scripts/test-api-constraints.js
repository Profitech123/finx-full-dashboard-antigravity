const fs = require('fs');
const path = require('path');

// Load env vars from .env.local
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
const objectName = process.env.LEADS_UPSTREAM_OBJECT || "user-pre-approved";
const apiToken = process.env.LEADS_UPSTREAM_API_TOKEN;
const bearerToken = process.env.LEADS_UPSTREAM_BEARER_TOKEN;

async function testConstraint() {
    console.log('Testing Bubble.io style constraints...');

    // Try to specificy a constraint for Modified Date > 2024-01-01
    const constraints = [
        {
            key: "Modified Date",
            constraint_type: "greater than",
            value: "2025-01-01T00:00:00.000Z" // Recent date
        }
    ];

    const encodedConstraints = JSON.stringify(constraints);
    const url = `${upstreamBase}/obj/${objectName}?constraints=${encodeURIComponent(encodedConstraints)}&limit=10`;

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
            console.log('First record Modified Date:', results[0]['Modified Date']);
        }

    } catch (err) {
        console.error('Error:', err.message);
    }
}

testConstraint();
