// Rolagem suave para links internos
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const alvo = document.querySelector(this.getAttribute("href"));
    if (alvo) {
      alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Formulário de contato
const form = document.getElementById("form-contato");
const mensagemSucesso = form.querySelector(".mensagem-sucesso");
const listaContatos = document.getElementById("lista-contatos");

// Função para atualizar a lista de contatos na tela
function atualizarLista() {
  const contatos = JSON.parse(localStorage.getItem("contatos")) || [];
  listaContatos.innerHTML = ""; // limpa a lista

  contatos.forEach(contato => {
    const li = document.createElement("li");
    li.textContent = `${contato.nome} - ${contato.email}: "${contato.mensagem}"`;
    listaContatos.appendChild(li);
  });
}

// Ao enviar o formulário
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const mensagem = form.querySelector("textarea").value.trim();

  if (!nome || !email || !mensagem) {
    alert("⚠️ Por favor, preencha todos os campos!");
    return;
  }

  // Recupera contatos antigos
  const contatos = JSON.parse(localStorage.getItem("contatos")) || [];

  // Adiciona o novo contato
  contatos.push({ nome, email, mensagem });

  // Salva de volta no localStorage
  localStorage.setItem("contatos", JSON.stringify(contatos));

  // Mostra mensagem de sucesso
  mensagemSucesso.textContent = `✅ Obrigado, ${nome}! Mensagem enviada com sucesso.`;
  mensagemSucesso.classList.add("show");

  // Limpa o formulário
  form.reset();

  // Oculta mensagem após 3 segundos
  setTimeout(() => {
    mensagemSucesso.classList.remove("show");
  }, 3000);

  // Atualiza a lista de contatos
  atualizarLista();
});

// Exibe contatos ao carregar a página
atualizarLista();


