function fazerLogin() {
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const mensagem = document.getElementById("mensagem");

  if (usuario === "" || senha === "") {
    mensagem.textContent = "Preencha todos os campos!";
    mensagem.style.color = "red";
    return;
  }
  
  if (usuario === "MaryCristina" && senha === "20262026") {
    mensagem.textContent = "Login realizado com sucesso!";
    mensagem.style.color = "white";
    setTimeout(() => {
      location.href = "dashboard-roxo.html";
     }, 1000) 
  } else {
    mensagem.textContent = "Usuário ou senha incorretos!";
    mensagem.style.color = "red";
  }
}

function toggleVerSenha() {
  const senhaInput = document.getElementById("senha");
  const icone = document.getElementById("toggleSenha");

  if (senhaInput.type === "password") {
    senhaInput.type = "text";
    icone.className = "bx bxs-hide";
  } else {
    senhaInput.type = "password";
    icone.className = "bx bxs-show";
  }
}