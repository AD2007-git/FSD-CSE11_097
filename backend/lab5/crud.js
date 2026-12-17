import http from "node:http";

let userData = [
  { id: 1, name: "Akshat", email: "akshat@gmail.com" },
  { id: 2, name: "Akarsh", email: "akarsh@gmail.com" },
  { id: 3, name: "Ansh", email: "ansh@gmail.com" }
];

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`).pathname;
  const method = req.method;
  if (url === "/users" && method === "GET") {
    return sendJSON(res, 200, userData);
  }
  if (url.startsWith("/users/") && method === "GET") {
    const id = Number(url.split("/")[2]);
    const user = userData.find((u) => u.id === id);
    if (!user) {
      return sendJSON(res, 404, { error: "User not found" });
    }
    return sendJSON(res, 200, user);
  }
  if (url === "/users" && method === "POST") {
    try {
      const data = await readBody(req);
      if (!data.name || !data.email) {
        return sendJSON(res, 400, { error: "name and email are required" });
      }
      const newUser = {
        id: data.id ?? (userData.length ? Math.max(...userData.map((u) => u.id)) + 1 : 1),
        name: data.name,
        email: data.email
      };
      userData.push(newUser);
      return sendJSON(res, 201, { message: "User created", user: newUser });
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }
  if (url.startsWith("/users/") && method === "PUT") {
    const id = Number(url.split("/")[2]);
    const index = userData.findIndex((u) => u.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "User not found" });
    }
    try {
      const data = await readBody(req);
      userData[index] = {
        id: userData[index].id,
        name: data.name ?? userData[index].name,
        email: data.email ?? userData[index].email
      };
      return sendJSON(res, 200, { message: "User updated", user: userData[index] });
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }
  if (url.startsWith("/users/") && method === "DELETE") {
    const id = Number(url.split("/")[2]);
    const index = userData.findIndex((u) => u.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "User not found" });
    }
    const deleted = userData.splice(index, 1)[0];
    return sendJSON(res, 200, { message: "User deleted", user: deleted });
  }
  return sendJSON(res, 404, { error: "Route not found" });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`CRUD server running at http://localhost:${PORT}`);
});