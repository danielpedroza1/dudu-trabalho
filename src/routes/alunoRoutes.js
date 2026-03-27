import express from "express";
import {
  criarAluno,
  listarAlunos,
  editarAluno,
  excluirAluno
} from "../controllers/alunoController.js";

const router = express.Router();

router.post("/alunos", criarAluno);
router.get("/alunos", listarAlunos);
router.put("/alunos/:id", editarAluno);
router.delete("/alunos/:id", excluirAluno);

export default router;