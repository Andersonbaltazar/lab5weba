const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

// Middleware
app.use(express.json()); // Para leer JSON en las solicitudes
app.use(cors()); // Permitir solicitudes de otros dominios
app.use(morgan("dev")); // detalles de cada petición

const ticketRoutes = require("./api-restful/routers/ticket.routes");
const notificationRoutes = require("./api-restful/routers/notification.routes");

const errorHandler = require("./middleware/errorHandler");

app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.send("¡Bienvenido a la API RESTful!");
});

app.use((req, res, next) => {
  const error = new Error(`Ruta no encontrada: ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
