const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const CSV_URL = 'https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv';
const DATA_DIR = path.join(__dirname, 'data');
const REPO_CSV_PATH = path.join(DATA_DIR, 'nhtsa-ads-incidents.csv');
const REPO_DATE_PATH = path.join(DATA_DIR, 'last-pull-date.txt');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function serveRepoCsv(res) {
  try {
    if (!fs.existsSync(REPO_CSV_PATH)) { res.statusCode = 404; res.end('Not found'); return; }
    const csv = fs.readFileSync(REPO_CSV_PATH, 'utf8');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.end(csv);
  } catch (e) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Error reading file');
  }
}

function serveRepoDate(res) {
  try {
    if (!fs.existsSync(REPO_DATE_PATH)) { res.statusCode = 404; res.end('Not found'); return; }
    const date = fs.readFileSync(REPO_DATE_PATH, 'utf8').trim();
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(date);
  } catch (e) {
    res.statusCode = 500;
    res.end('');
  }
}

function saveCsvToRepo(csvText, res) {
  try {
    const dateStr = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(REPO_CSV_PATH, csvText, 'utf8');
    fs.writeFileSync(REPO_DATE_PATH, dateStr + '\n', 'utf8');
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ date: dateStr }));
  } catch (e) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Error saving file');
  }
}

const server = http.createServer(async (req, res) => {
  // Saved CSV in repo (shared across team)
  if (req.url === '/data/nhtsa-ads-incidents.csv' && req.method === 'GET') {
    serveRepoCsv(res);
    return;
  }
  if (req.url === '/data/last-pull-date.txt' && req.method === 'GET') {
    serveRepoDate(res);
    return;
  }
  if (req.url === '/api/save-nhtsa-csv' && req.method === 'POST') {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8');
      saveCsvToRepo(body, res);
    });
    return;
  }

  // Live CSV from NHTSA (same-origin, avoids CORS)
  if (req.url === '/api/nhtsa-ads.csv' && req.method === 'GET') {
    try {
      const response = await fetch(CSV_URL);
      if (!response.ok) throw new Error('NHTSA returned ' + response.status);
      const text = await response.text();
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.end(text);
    } catch (e) {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'text/plain');
      res.end('Could not fetch NHTSA data: ' + (e.message || 'network error'));
    }
    return;
  }

  // Serve index.html for / or /index.html
  if (req.url === '/' || req.url === '/index.html') {
    const file = path.join(__dirname, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
    return;
  }

  res.statusCode = 404;
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log('NHTSA ADS Tracker running at http://localhost:' + PORT);
  console.log('Open that URL in your browser, then click "Pull Latest NHTSA Data".');
});
