const http = require('http');

const endpoints = [
    { path: '/login', expectedStatus: 200, name: 'Login Page' },
    { path: '/', expectedStatus: 307, name: 'Root (Redirects to Login)' },
    { path: '/dashboard', expectedStatus: 307, name: 'Dashboard (Redirects to Login)' },
    { path: '/api/leads', expectedStatus: 401, name: 'API Leads' },
    { path: '/api/dashboard', expectedStatus: 401, name: 'API Dashboard' },
    { path: '/api/dashboard/executive', expectedStatus: 401, name: 'API Executive Dashboard' },
    { path: '/api/analytics', expectedStatus: 401, name: 'API Analytics' },
    { path: '/api/my-work', expectedStatus: 401, name: 'API My Work' },
];

function check(endpoint) {
    return new Promise((resolve) => {
        http.get(`http://localhost:3000${endpoint.path}`, (res) => {
            const success = res.statusCode === endpoint.expectedStatus;
            const result = success ? 'PASS' : 'FAIL';
            console.log(`[${result}] ${endpoint.name} (${endpoint.path}) - Expected: ${endpoint.expectedStatus}, Got: ${res.statusCode}`);
            resolve(success);
        }).on('error', (e) => {
            console.log(`[ERROR] ${endpoint.name} - ${e.message}`);
            resolve(false);
        });
    });
}

async function run() {
    console.log('Starting Expanded Health Checks...');
    // Wait a bit for server to fully start
    await new Promise(r => setTimeout(r, 2000));

    let passed = 0;
    for (const ep of endpoints) {
        if (await check(ep)) passed++;
    }
    console.log(`\nTests Completed: ${passed}/${endpoints.length} Passed`);

    if (passed === endpoints.length) {
        console.log('✅ System Health: GOOD');
    } else {
        console.log('❌ System Health: FAIL');
        process.exit(1);
    }
}

run();
