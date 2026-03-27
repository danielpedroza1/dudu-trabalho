const API = "http://localhost:3000/api/alunos";

let editandoId = null;

// LISTAR
async function listarAlunos() {
  const res = await fetch(API);
  const alunos = await res.json();

  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  alunos.forEach(a => {
    tabela.innerHTML += `
      <tr>
        <td>${a.nome}</td>
        <td>${a.idade}</td>
        <td>${a.email}</td>
        <td>${a.telefone}</td>
        <td>
          <button onclick="editar(${a.id}, '${a.nome}', ${a.idade}, '${a.email}', '${a.telefone}')">Editar</button>
          <button onclick="excluir(${a.id})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

// SALVAR (criar ou editar)
document.getElementById("btnSalvar").addEventListener("click", async () => {
  const aluno = {
    nome: nome.value,
    idade: idade.value,
    email: email.value,
    telefone: telefone.value
  };

  if (editandoId) {
    await fetch(`${API}/${editandoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aluno)
    });
    editandoId = null;
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aluno)
    });
  }

  limparCampos();
  listarAlunos();
});

// EDITAR
function editar(id, nomeV, idadeV, emailV, telefoneV) {
  editandoId = id;

  nome.value = nomeV;
  idade.value = idadeV;
  email.value = emailV;
  telefone.value = telefoneV;
}

// EXCLUIR
async function excluir(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  listarAlunos();
}

// LIMPAR
function limparCampos() {
  nome.value = "";
  idade.value = "";
  email.value = "";
  telefone.value = "";
}

// INICIAR
listarAlunos();