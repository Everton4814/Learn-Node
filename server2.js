import http from 'http';
const PORT = process.env.PORT;
const users = [
    {id: 1, name: 'Bruno'},
    {id: 2, name: 'Johnny'},
    {id: 3, name: 'Gael'}
];


const server = http.createServer((req, res) => {
    if (req.url === '/api/users' && req.method === 'GET') {
        res.writeHead(200, { 'Content-type': 'text/html' });
        res.end(JSON.stringify(users));
    } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === 'GET') {
        res.setHeader('content-type', 'application/json');
        res.write(JSON.stringify(users[0]));
        res.end();
    } else {
        res.setHeader('Content-type', 'application/json');
        res.statusCode = 404;
        res.write(JSON.stringify({message: 'Route not found' }));
        res.end();
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});