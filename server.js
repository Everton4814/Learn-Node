import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';
const PORT = process.env.PORT;

// Get current path
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async(_req, res) => {
    try {
        if (_req.method === 'GET') {
            let filePath;
            if (_req.url === '/') {
                // res.writeHead(200, { 'Content-Type': 'text/html' });
                // res.end('<h1>Homepage</h1>');
                filePath = path.join(__dirname, 'public', 'homepage.html');
            } else if (_req.url === '/about') {
                // res.writeHead(200, { 'Content-Type': 'text/html' });
                // res.end('<h1>About</h1>');
                filePath = path.join(__dirname, 'public', 'about.html');
            } else {
                // res.writeHead(404, { 'Content-Type': 'text/html' });
                // res.end('<h1>Not Found</h1>');
                throw new Error('Not Found');
            }
            const data = await fs.readFile(filePath);
            res.setHeader('Content-Type', 'text/html');
            res.write(data);
            res.end();
        } else {
            throw new Error('Method not allowed');
        }
    } catch (error) {
        res.writeHead(500, { 'content-type': 'text/html '});
        res.end('Server Error');
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});