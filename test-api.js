const http = require('http');

const test = (path, method = 'GET', data = null) => {
    return new Promise((resolve) => {
        const options = {
            hostname: '0.0.0.0',
            port: 3000,
            path: path,
            method: method,
            headers: data ? { 'Content-Type': 'application/json' } : {}
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                console.log(`\n[${method}] ${path} - Status: ${res.statusCode}`);
                console.log(body);
                resolve();
            });
        });

        if (data) req.write(JSON.stringify(data));
        req.end();
    });
};

async function runTests() {
    console.log("🚀 Iniciando pruebas de la API...");
    await test('/', 'GET');
    await test('/api/status', 'GET');
    await test('/api/users', 'GET');
    await test('/api/users', 'POST', { name: "Tester", email: "test@api.com", role: "admin" });
    await test('/api/users/4', 'GET');
    await test('/api/users/4', 'PUT', { name: "Tester Actualizado" });
    await test('/api/users/4', 'DELETE');
    await test('/api/no-existe', 'GET');
    console.log("\n✅ Pruebas finalizadas.");
}

runTests();
