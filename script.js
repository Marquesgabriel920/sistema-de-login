const cadastroForm=document.getElementById("cadastroForm");
const loginForm=document.getElementById("loginForm");
const logoutBtn=document.getElementById("logoutButton");



//Cadastro

if (cadastroForm) {
  cadastroForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("cadastroNome").value.trim();
    const email = document.getElementById("cadastroEmail").value.trim();
    const senha = document.getElementById("cadastroSenha").value.trim();
    const confirmarSenha = document.getElementById("cadastroConfirmarSenha").value.trim();
    const mensagem = document.getElementById("cadastroMensagem");

    mensagem.textContent = "";

    if (!nome || !email || !senha || !confirmarSenha) {
      mensagem.textContent = "Preencha todos os campos.";
      return;
    }

    if (senha !== confirmarSenha) {
      mensagem.textContent = "As senhas não coincidem.";
      return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioExiste = usuarios.some(function (usuario) {
      return usuario.email === email;
    });

    if (usuarioExiste) {
      mensagem.textContent = "Este e-mail já está cadastrado.";
      return;
    }

    const novoUsuario = {
      nome: nome,
      email: email,
      senha: senha
    };

    usuarios.push(novoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso.";

    cadastroForm.reset();
  });
}




//Login

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value.trim();
    const mensagem = document.getElementById("loginMensagem");

    mensagem.textContent = "";

    if (!email || !senha) {
      mensagem.textContent = "Preencha todos os campos.";
      return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuarios.find(function (usuario) {
      return usuario.email === email && usuario.senha === senha;
    });

    if (!usuarioEncontrado) {
      mensagem.textContent = "E-mail ou senha inválidos.";
      return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));

    window.location.href = "painel.html";
  });
}

//Logout

const usuarioLogadoSpan = document.getElementById("usuarioLogado");

if (usuarioLogadoSpan) {
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

  if (!usuarioLogado) {
    window.location.href = "index.html";
  } else {
    usuarioLogadoSpan.textContent = usuarioLogado.nome;
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
  });
}