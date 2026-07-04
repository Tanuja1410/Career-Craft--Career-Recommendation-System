const http = require('http');

function makeRequest(path, data) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        };
        const req = http.request(options, (res) => {
            let responseBody = '';
            res.on('data', chunk => responseBody += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: responseBody }));
        });
        req.on('error', reject);
        req.write(body);
        req.end();
    });
}

async function test() {
    // Test 1: Login with correct credentials
    console.log('--- Test: Correct Login ---');
    const r1 = await makeRequest('/api/auth/login', {
        email: 'testuser@example.com',
        password: 'password123'
    });
    console.log('STATUS:', r1.status, 'RESPONSE:', r1.body);

    // Test 2: Login with wrong password
    console.log('\n--- Test: Wrong Password ---');
    const r2 = await makeRequest('/api/auth/login', {
        email: 'testuser@example.com',
        password: 'wrongpassword'
    });
    console.log('STATUS:', r2.status, 'RESPONSE:', r2.body);
}

test().catch(console.error);
