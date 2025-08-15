document.addEventListener('DOMContentLoaded', () => {
    // Elementos do DOM
    const productName = document.getElementById('productName');
    const deliveryTime = document.getElementById('deliveryTime');
    const price = document.getElementById('price');
    const description = document.getElementById('description');
    const sellerName = document.getElementById('sellerName');
    const rating = document.getElementById('rating');
    const imageUrlInput = document.getElementById('imageUrl'); // Captura o input da URL
    const imagePreview = document.getElementById('imagePreview'); // Captura o elemento de prévia da imagem
    const sellerId = document.getElementById('sellerId');
    const publishBtn = document.getElementById('publishBtn');

    // Função para atualizar a prévia da imagem
    const updateImagePreview = () => {
        const url = imageUrlInput.value.trim();
        if (url) {
            imagePreview.src = url;
            imagePreview.style.display = 'block';
        } else {
            imagePreview.src = '#';
            imagePreview.style.display = 'none';
        }
    };

    // Adiciona event listener para atualizar a prévia quando a URL mudar
    imageUrlInput.addEventListener('input', updateImagePreview);

    // Função para verificar se todos os campos obrigatórios estão preenchidos
    const checkFormValidity = () => {
        const isFormValid = productName.value.trim() !== '' &&
                            deliveryTime.value.trim() !== '' &&
                            price.value.trim() !== '' &&
                            description.value.trim() !== '' &&
                            sellerName.value.trim() !== '' &&
                            rating.value.trim() !== '';
        publishBtn.disabled = !isFormValid;
    };

    // Adiciona event listeners aos campos para checar a validade em tempo real
    document.querySelectorAll('.input-field:not(#imageUrl)[required]').forEach(input => {
        input.addEventListener('input', checkFormValidity);
    });
    imageUrlInput.addEventListener('input', checkFormValidity); // Inclui o input da URL na validação (opcional, dependendo se você quer obrigar uma imagem)

    // Event listener para o botão de publicar
    publishBtn.addEventListener('click', () => {
        // Gera um ID único para o vendedor e para o produto
        const uniqueSellerId = `user_${Date.now()}`;
        const uniqueProductId = `prod_${Date.now()}`;

        // Cria o objeto do produto com os dados do formulário
        const product = {
            id: uniqueProductId,
            nome: productName.value.trim(),
            prazo: deliveryTime.value.trim(),
            preco: parseFloat(price.value),
            descricao: description.value.trim(),
            vendedor: sellerName.value.trim(),
            vendedorId: uniqueSellerId, // ID gerado para simular um usuário
            avaliacao: parseFloat(rating.value),
            // Usa a imagem do formulário ou deixa vazio se não houver URL
            imagem: imageUrlInput.value.trim()
        };

        try {
            // 1. Pega os produtos existentes do localStorage
            const existingProductsJSON = localStorage.getItem('produtos');

            // 2. Se não houver produtos, cria um novo array. Se houver, converte a string JSON em array.
            let products = existingProductsJSON ? JSON.parse(existingProductsJSON) : [];

            // 3. Adiciona o novo produto ao array
            products.push(product);

            // 4. Salva o array atualizado de volta no localStorage, convertendo para string JSON
            localStorage.setItem('produtos', JSON.stringify(products));

            // Feedback para o usuário
            alert("Serviço publicado com sucesso!");

            // Redirecionamento para a página de vendas
            window.location.href = 'vendas.html';

        } catch (error) {
            console.error("Erro ao salvar no Local Storage: ", error);
            alert("Ocorreu um erro ao publicar o serviço. Verifique o console para mais detalhes.");
        }
    });

    // Inicializa a verificação de validade para o estado inicial do formulário
    checkFormValidity();
    updateImagePreview(); // Exibe a prévia se já houver algo no campo ao carregar a página (útil em edições futuras)
});