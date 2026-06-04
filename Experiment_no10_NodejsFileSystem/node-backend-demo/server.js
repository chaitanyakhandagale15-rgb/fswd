const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  // Home Route
  if (req.url === "/" && req.method === "GET") {
    res.write("Home Page");
    res.end();
  }

  // Read File
  else if (req.url === "/read" && req.method === "GET") {
    fs.readFile("demo.txt", "utf-8", (err, data) => {
      if (err) {
        res.write("Error reading file");
      } else {
        res.write(data);
      }
      res.end();
    });
  }

  // Create File
  else if (req.url === "/create" && req.method === "GET") {
    fs.writeFile("newFile.txt", "This file is created using Node.js", (err) => {
      if (err) {
        res.write("Error creating file");
      } else {
        res.write("File created successfully");
      }
      res.end();
    });
  }

  // Update File
  else if (req.url === "/update" && req.method === "GET") {
    fs.writeFile("demo.txt", "Updated content of demo.txt", (err) => {
      if (err) {
        res.write("Error updating file");
      } else {
        res.write("File updated successfully");
      }
      res.end();
    });
  }

  // Append Data
  else if (req.url === "/append" && req.method === "GET") {
    fs.appendFile("demo.txt", "\nNew line added using appendFile.", (err) => {
      if (err) {
        res.write("Error appending data");
      } else {
        res.write("Data appended successfully");
      }
      res.end();
    });
  }

  // Delete File
  else if (req.url === "/delete" && req.method === "GET") {
    fs.unlink("demo.txt", (err) => {
      if (err) {
        res.write("Error deleting file");
      } else {
        res.write("File deleted successfully");
      }
      res.end();
    });
  }

  // Rename File
  else if (req.url === "/rename" && req.method === "GET") {
    fs.rename("newFile.txt", "renamedFile.txt", (err) => {
      if (err) {
        res.write("Error renaming file");
      } else {
        res.write("File renamed successfully");
      }
      res.end();
    });
  }

  // File Info
  else if (req.url === "/stats" && req.method === "GET") {
    fs.stat("demo.txt", (err, stats) => {
      if (err) {
        res.write("Error getting file info");
      } else {
        res.write(JSON.stringify(stats, null, 2));
      }
      res.end();
    });
  }

  // 404 Route
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.write("404 Not Found");
    res.end();
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
