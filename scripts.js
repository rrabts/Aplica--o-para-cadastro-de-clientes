const form = document.getElementById("clientForm");
const clientList = document.getElementById("clientList");
const btnAdd = document.getElementById("btnAdd");

const API_URL = "https://crudcrud.com/api/9a7920e7fa2e44edbe3d1741e84e7fd0/clientes";

function renderCliente(cliente) {
  const li = document.createElement("li");
  li.dataset.id = cliente._id;

  li.innerHTML = 
    `Nome: ${cliente.nome} - Email: ${cliente.email} <button class="btnRemover" type="button">Excluir</button>`;

  clientList.appendChild(li);
}

function carregarClientes() {
  clientList.innerHTML = "";

  fetch(API_URL)
    .then(resposta => resposta.json())
    .then(clientes => {
      clientes.forEach(renderCliente);
    })
    .catch(erro => console.error(erro));
}

carregarClientes();

btnAdd.addEventListener("click", function (event) {
  event.preventDefault();

  const nomeClientes = document.getElementById("nome").value;
  const emailClientes = document.getElementById("email").value;

  if (!nomeClientes || !emailClientes) return;

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nome: nomeClientes,
      email: emailClientes
    })
  })
    .then(resposta => resposta.json())
    .then(clienteAdicionado => {
      renderCliente(clienteAdicionado);
      document.getElementById("nome").value = "";
      document.getElementById("email").value = "";
    })
    .catch(erro => console.error(erro));
});

function deletarClientePorId(id) {
  return fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}

clientList.addEventListener("click", evento => {
  const btn = evento.target;

  if (!btn.classList.contains("btnRemover")) return;

  const li = btn.closest("li");
  const id = li.dataset.id;

  if (!id) return;

  deletarClientePorId(id)
    .then(() => {
      li.remove();
      alert("Cliente deletado com sucesso!");
    })
    .catch(erro => console.error(erro));
});
