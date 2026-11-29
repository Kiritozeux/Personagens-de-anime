const form = document.getElementById("form-login");
const msg = document.getElementById("msg-login");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // não recarrega a página

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value;

  // Login de exemplo (troque pelos seus dados ou por um servidor depois)
  if (usuario === "admin" && senha === "1234") {
    msg.textContent = "Login realizado! Entrando...";
    setTimeout(() => (window.location.href = "index.html"), 800);
  } else {
    msg.textContent = "Usuário ou senha incorretos.";
  }
});
