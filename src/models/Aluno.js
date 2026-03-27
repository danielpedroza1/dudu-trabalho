import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Aluno = sequelize.define("Aluno", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  idade: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

export default Aluno;