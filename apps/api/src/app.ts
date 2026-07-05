import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import authRoutes from "./modules/auth/auth.routes.js"
import { errorMiddleware } from "./shared/middleware/error.middleware.js";

const app = express();

app.use(cors());

app.use(express.json());

// app.get("/", (req, res) => {
//     res.json({
//         success: true,
//         message: "FacultyHunter API is running 🚀"
//     });
// });
app.use("/api", routes);
app.use("/api/auth", authRoutes);

// app.use("/api/health",healthRoutes);
app.use(errorMiddleware);
export default app;
