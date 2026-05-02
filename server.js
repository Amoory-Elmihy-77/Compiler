const http = require("http");
const fs = require("fs");
const path = require("path");
const { Scanner } = require("./scanner");
const { Parser } = require("./parser");

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Serve index.html
  if (req.url === "/" && req.method === "GET") {
    const filePath = path.join(__dirname, "index.html");
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
    return;
  }

  // Serve style.css
  if (req.url === "/style.css" && req.method === "GET") {
    const filePath = path.join(__dirname, "style.css");
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/css" });
      res.end(data);
    });
    return;
  }

  // API: Run Scanner
  if (req.url === "/api/scan" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const sourceCode = data.code;

        const scanner = new Scanner(sourceCode);
        const tokens = scanner.tokenize();
        const tokenTable = scanner.getTokenTable();

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: true,
            tokens: tokenTable,
            message: `Scanned successfully. Found ${tokenTable.length} tokens.`,
          }),
        );
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            error: err.message,
          }),
        );
      }
    });
    return;
  }

  // API: Run Parser
  if (req.url === "/api/parse" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const sourceCode = data.code;

        // First scan
        const scanner = new Scanner(sourceCode);
        const tokens = scanner.tokenize();

        // Then parse
        const parser = new Parser(tokens);
        const success = parser.parse();

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: success,
            result: parser.getResult(),
            parseTree: parser.getParseTree(),
            tokens: scanner.getTokenTable(),
          }),
        );
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            error: err.message,
          }),
        );
      }
    });
    return;
  }

  // 404
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not Found");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
