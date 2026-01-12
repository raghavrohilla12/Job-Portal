const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// DB connect
connectDB();

// 🔹 Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 🔹 API routes
app.use("/api", require("./routes/loginRoutes"));

// 🔹 Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 🔹 Server start
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
