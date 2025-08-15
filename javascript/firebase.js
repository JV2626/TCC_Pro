// Configuração do Firebase (substitua com suas credenciais)
const firebaseConfig = {
  apiKey: "AIzaSyAKTwMCe5sUPoZz5jwSYV1WiNmGjGxNxY8",
  authDomain: "tcciwill.firebaseapp.com",
  databaseURL: "https://tcciwill-default-rtdb.firebaseio.com",
  projectId: "tcciwill",
  storageBucket: "tcciwill.firebasestorage.app",
  messagingSenderId: "35460029082",
  appId: "1:35460029082:web:90ae52ac65ff355d8f9d23",
  measurementId: "G-YHPBHZQJBW"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth(); //com e-mail/senha
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorMessage = document.getElementById("errorMessage");

  errorMessage.style.display = "none";

  auth.signInWithEmailAndPassword(email, password)
      .then(() => {
          // Redireciona para a página de dashboard após login
          window.location.href = "termos.html";
      })
      .catch((error) => {
          // Mensagem única para erros de email/senha
          errorMessage.textContent = "E-mail ou senha incorretos. Por favor, tente novamente.";
          errorMessage.style.display = "block";
      });
});

// Verifica se o usuário já está logado ao carregar a página
auth.onAuthStateChanged((user) => {
  if (user) {
      // Se já estiver autenticado, redireciona para o termos
      window.location.href = "termos.html";
  }
});

//Login com o google
const provider = new firebase.auth.GoogleAuthProvider();
provider.addScope('email'); // Adiciona permissão para e-mail

// Login com Google
document.getElementById("googleLogin").addEventListener("click", () => {
  auth.signInWithPopup(provider)
  .then((result) => {
    console.log("Usuário logado:", result.user);
    window.location.href = "termos.html";
})
.catch((error) => {
  console.error("Erro detalhado:", error);
  document.getElementById("errorMessage").textContent = 
      "Erro ao conectar com Google. Verifique o console para detalhes.";
});
});

// Verifica se o usuário já está logado
auth.onAuthStateChanged((user) => {
  if (user && window.location.pathname.includes("login.html")) {
      window.location.href = "termos.html"; // Se já logado, redireciona
  }
});

// Recuperação de senha
document.getElementById("forgotPassword").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("passwordResetModal").style.display = "block";
});

document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("passwordResetModal").style.display = "none";
});

document.getElementById("passwordResetForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("resetEmail").value;
  const errorMessage = document.getElementById("resetErrorMessage");

  errorMessage.style.display = "none";

  auth.sendPasswordResetEmail(email)
      .then(() => {
          alert("E-mail de recuperação enviado! Verifique sua caixa de entrada.");
          document.getElementById("passwordResetModal").style.display = "none";
      })
      .catch((error) => {
          errorMessage.textContent = "Erro ao enviar e-mail. Verifique se o e-mail está correto.";
          errorMessage.style.display = "block";
      });
});