const http = require('http');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');

    res.end('Hello! My name is Deena Kumari. This is my test branch. Welcome to my DevOps CI/CD Pipeline Project.');
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://localhost:${port}/`);
});