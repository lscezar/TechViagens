document.addEventListener('DOMContentLoaded', () => {
    // Array de objetos com os destinos
    const destinos = [
        {
            nome: 'Curitiba',
            preco: '399',
            imagem: 'https://images.unsplash.com/photo-1656682546538-a0b1b515e3cf?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            nome: 'São Paulo',
            preco: '299',
            imagem: 'https://images.unsplash.com/photo-1680573346177-16adaf21f56f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFzcHxlbnwwfHwwfHx8MA%3D%3D'
        },
        {
            nome: 'Orlando',
            preco: '1.800',
            imagem: 'https://images.unsplash.com/photo-1539886075737-7a69d4c28c33?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGlzbmV5JTIwb3JsYW5kb3xlbnwwfHwwfHx8MA%3D%3D'
        },
        {
            nome: 'Lisboa',
            preco: '2.200',
            imagem: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGlzYm9hJTIwcG9ydHVnYWx8ZW58MHx8MHx8fDA%3D'
        },
        {
            nome: 'Rio de Janeiro',
            preco: '399',
            imagem: 'https://images.unsplash.com/photo-1544989164-31dc3c645987?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmlvJTIwZGUlMjBqYW5laXJvfGVufDB8fDB8fHww'
        },
        {
            nome: 'Grécia',
            preco: '3.200',
            imagem: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlY2lhfGVufDB8fDB8fHww'
        },
        {
            nome: 'Lençóis Maranhenses',
            preco: '2.200',
            imagem: 'https://images.unsplash.com/photo-1591870510323-e20965f14d69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVuY29pcyUyMG1hcmFuaGVuc2VzfGVufDB8fDB8fHww'
        }
    ];

    // Seleciona o grid de destinos no HTML
    const gridDestinos = document.getElementById('grid-destinos');
    
    // Função para criar e exibir os cartões de destino
    function renderizarDestinos() {
        destinos.forEach(destino => {
            const cartao = document.createElement('div');
            // Define a classe do cartão para corresponder ao CSS
            cartao.className = 'cartao-destino';

            // Preenche o HTML interno do cartão com os dados do destino
            cartao.innerHTML = `
                <img src="${destino.imagem}" alt="Foto de ${destino.nome}">
                <div class="cartao-conteudo">
                    <h3>${destino.nome}</h3>
                    <p>A partir de R$ ${destino.preco}</p>
                    <a href="#" class="btn-cartao">Reservar agora</a>
                </div>
            `;
            // Adiciona o cartão criado ao grid
            gridDestinos.appendChild(cartao);
        });
    }

    // Chama a função para exibir os destinos quando a página carregar
    renderizarDestinos();

    // Seleciona os elementos do formulário e da área de resultados
    const formBusca = document.getElementById('form-busca');
    const resultadosBusca = document.getElementById('resultados-busca');

    // Adiciona um evento de "submit" (envio) ao formulário
    formBusca.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o recarregamento da página

        // Pega os valores dos campos do formulário
        const origem = document.getElementById('origem').value;
        const destino = document.getElementById('destino').value;
        const dataIda = document.getElementById('data-ida').value;
        
        // Validação simples dos campos
        if (!origem || !destino || !dataIda) {
            resultadosBusca.textContent = 'Por favor, preencha os campos de origem, destino e data de ida.';
            resultadosBusca.style.color = 'red';
            return;
        }
        
        // Exibe uma mensagem de busca
        resultadosBusca.style.color = 'var(--primary-color)';
        resultadosBusca.innerHTML = `
            Buscando os melhores voos de <strong>${origem}</strong> para <strong>${destino}</strong>... ✈️
        `;
        
        // Limpa a mensagem após 5 segundos
        setTimeout(() => {
            resultadosBusca.innerHTML = '';
        }, 5000);
    });
});