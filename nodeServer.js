// server.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to get content type
function getContentType(ext) {
    switch (ext) {
        case '.js': return 'text/javascript';
        case '.css': return 'text/css';
        case '.json': return 'application/json';
        case '.html': return 'text/html';
        default: return 'application/octet-stream';
    }
}

const server = http.createServer((req, res) => {
    console.log('Request:', req.url);

    // Default to Blog.html if root
    let filePath = req.url === '/' ? path.join(__dirname, 'Blog.html') : path.join(__dirname, req.url);

    // Normalize file path to prevent errors
    filePath = path.normalize(filePath);

    const ext = path.extname(filePath);
    const contentType = getContentType(ext);

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404: File Not Found');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});