// Configuração do Firebase (necessária para autenticação)
const firebaseConfig = {
    apiKey: "AIzaSyAKTwMCe5sUPoZz5jwSYV1WiNmGjGxNxY8",
    authDomain: "tcciwill.firebaseapp.com",
    projectId: "tcciwill",
    storageBucket: "tcciwill.appspot.com",
    messagingSenderId: "35460029082",
    appId: "1:35460029082:web:90ae52ac65ff355d8f9d23"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// --- SEÇÃO DE AUTENTICAÇÃO E LOGOUT (COM FIREBASE) ---

// Função de Logout
const logout = () => {
    auth.signOut().then(() => {
        window.location.href = "index.html";
    });
};

// Adiciona evento aos botões de logout
document.getElementById("logoutBtnNav").addEventListener("click", logout);
document.getElementById("logoutBtnDropdown").addEventListener("click", logout);

// Verifica se o usuário está logado
auth.onAuthStateChanged((user) => {
    if (!user) {
        // Se não estiver logado, redireciona para a página de login
        window.location.href = "login.html";
    } else {
        // Opcional: Você pode usar o nome do usuário logado se quiser
        console.log("Usuário autenticado:", user.displayName || user.email);
    }
});


// --- SEÇÃO DE CARREGAMENTO DE PRODUTOS (COM LOCAL STORAGE) ---

document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('productGrid');
    const loader = document.getElementById('loader');

    const loadProductsFromLocalStorage = () => {
        loader.style.display = 'flex'; // Mostra o loader
        productGrid.innerHTML = ''; // Limpa a grade de produtos

        try {
            const productsJSON = localStorage.getItem('produtos');

            if (!productsJSON || JSON.parse(productsJSON).length === 0) {
                loader.style.display = 'none';
                productGrid.innerHTML = "<p>Nenhum serviço encontrado. Clique em 'Novo Serviço' para cadastrar o primeiro!</p>";
                return;
            }

            const products = JSON.parse(productsJSON);
            loader.style.display = 'none';

            products.forEach((product) => {
                const imageUrl = product.imagem || 'https://via.placeholder.com/400x250?text=Sem+Imagem';
                const precoFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco);
                const card = document.createElement('div');
                card.classList.add('product-card');
                card.setAttribute('data-id', product.id);

                let ratingHtml = '';
                if (product.avaliacao && product.avaliacao > 0) {
                    ratingHtml += '<div class="product-rating">';
                    for (let i = 1; i <= 5; i++) {
                        ratingHtml += `<i class="fas fa-star ${i <= product.avaliacao ? 'filled' : ''}"></i>`;
                    }
                    ratingHtml += `<span>(${product.avaliacao.toFixed(1)})</span></div>`;
                } else {
                    ratingHtml = '<div class="product-rating-none">Sem avaliação</div>';
                }

                card.innerHTML = `
                    <div class="product-image-container">
                        <img src="${imageUrl}" alt="${product.nome}" class="product-image">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.nome}</h3>
                        <div class="product-seller">
                            <i class="fas fa-user-circle"></i>
                            <span>${product.vendedor || 'Vendedor não informado'}</span>
                        </div>
                        <p class="product-description">${product.descricao}</p>
                        <div class="product-meta">
                            ${ratingHtml}
                            <div class="product-deadline">
                                <i class="fas fa-stopwatch"></i>
                                <span>${product.prazo || 'N/A'}</span>
                            </div>
                        </div>
                        <div class="product-footer">
                            <div class="product-price">${precoFormatado}</div>
                            <button class="product-btn">
                                <i class="fas fa-shopping-cart"></i> Ver mais
                            </button>
                        </div>
                    </div>
                `;
                productGrid.appendChild(card);
            });

        } catch (error) {
            loader.style.display = 'none';
            console.error("Erro ao carregar produtos do Local Storage: ", error);
            productGrid.innerHTML = "<p>Ocorreu um erro ao carregar os serviços.</p>";
        }
    };

    // Chama a função para carregar os produtos do Local Storage
    loadProductsFromLocalStorage();
});