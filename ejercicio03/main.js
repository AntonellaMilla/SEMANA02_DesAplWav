// main.js
const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const { method, url } = req;

  // GET /students
  if (url === "/students" && method === "GET") {
    res.statusCode = 200;
    return res.end(JSON.stringify(repo.getAll()));
  }

  // GET /students/:id
  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);
    res.statusCode = student ? 200 : 404;
    return res.end(
      student ? JSON.stringify(student) : JSON.stringify({ error: "Estudiante no encontrado" })
    );
  }

  // POST /students
  else if (url === "/students" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const newStudent = JSON.parse(body);

      // Validaciones obligatorias
      if (!newStudent.name || !newStudent.email || !newStudent.course || !newStudent.phone) {
        res.statusCode = 400;
        return res.end(
          JSON.stringify({ error: "Faltan campos obligatorios: nombre, correo, carrera, celular" })
        );
      }

      const created = repo.create(newStudent);
      res.statusCode = 201;
      res.end(JSON.stringify(created));
    });
  }

  // PUT /students/:id
  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const updated = repo.update(id, JSON.parse(body));
      res.statusCode = updated ? 200 : 404;
      res.end(
        updated ? JSON.stringify(updated) : JSON.stringify({ error: "Estudiante no encontrado" })
      );
    });
  }

  // DELETE /students/:id
  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);
    res.statusCode = deleted ? 200 : 404;
    res.end(
      deleted ? JSON.stringify(deleted) : JSON.stringify({ error: "Estudiante no encontrado" })
    );
  }

  // POST /ListByStatus
  else if (url === "/ListByStatus" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const { status } = JSON.parse(body);
      const result = repo.listByStatus(status);
      res.statusCode = 200;
      res.end(JSON.stringify(result));
    });
  }

  // POST /ListByGrade
  else if (url === "/ListByGrade" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      const { grade } = JSON.parse(body);
      const result = repo.listByGrade(grade);
      res.statusCode = 200;
      res.end(JSON.stringify(result));
    });
  }

  // Ruta no encontrada
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
