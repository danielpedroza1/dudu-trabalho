import express from "express";
import cors from "cors";
import sequelize from "./config/database.js";
import alunoRoutes from "./routes/alunoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", alunoRoutes);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
  });
});