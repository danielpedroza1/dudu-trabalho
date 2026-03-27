import Aluno from "../models/Aluno.js";

export const criarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.create(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const listarAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.findAll();
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const editarAluno = async (req, res) => {
  try {
    const { id } = req.params;
    await Aluno.update(req.body, { where: { id } });
    res.json({ mensagem: "Atualizado com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const excluirAluno = async (req, res) => {
  try {
    const { id } = req.params;
    await Aluno.destroy({ where: { id } });
    res.json({ mensagem: "Excluído com sucesso" });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};