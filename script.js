document.addEventListener('DOMContentLoaded', () => {

    const destinations = [
        {
            name: 'Curitiba',
            price: '399',
            image: 'https://images.unsplash.com/photo-1656682546538-a0b1b515e3cf?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: 'São Paulo',
            price: '299',
            image: 'https://images.unsplash.com/photo-1680573346177-16adaf21f56f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFzcHxlbnwwfHwwfHx8MA%3D%3D'
        },
        {
            name: 'Orlando',
            price: '1.800',
            image: 'https://images.unsplash.com/photo-1539886075737-7a69d4c28c33?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGlzbmV5JTIwb3JsYW5kb3xlbnwwfHwwfHx8MA%3D%3D'
        },
        {
            name: 'Lisboa',
            price: '2.200',
            image: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGlzYm9hJTIwcG9ydHVnYWx8ZW58MHx8MHx8fDA%3D'
        },
        {
            name: 'Rio de Janeiro',
            price: '399',
            image: 'https://images.unsplash.com/photo-1544989164-31dc3c645987?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmlvJTIwZGUlMjBqYW5laXJvfGVufDB8fDB8fHww'
        },
        {
            name: 'Grécia',
            price: '3.200',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlY2lhfGVufDB8fDB8fHww'
        },
        {
            name: 'Lençóis Maranhenses',
            price: '2.200',
            image: 'https://images.unsplash.com/photo-1591870510323-e20965f14d69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVuY29pcyUyMG1hcmFuaGVuc2VzfGVufDB8fDB8fHww'
        }
    ];

    const destinationsGrid = document.getElementById('destinations-grid');
    if (destinationsGrid) {
        destinations.forEach(dest => {
            const card = document.createElement('div');
            card.className = 'destination-card';
            card.innerHTML = `
                <img src="${dest.image}" alt="Foto de ${dest.name}">
                <div class="card-content">
                    <h3>${dest.name}</h3>
                    <p>A partir de R$ ${dest.price}</p>
                    <a href="#" class="btn-card">Reservar agora</a>
                </div>
            `;
            destinationsGrid.appendChild(card);
        });
    }

    const searchForm = document.getElementById('search-form');
    const searchResults = document.getElementById('search-results');

    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede o recarregamento da página

            const origin = document.getElementById('origin').value;
            const destination = document.getElementById('destination').value;
            const departureDate = document.getElementById('departure-date').value;

            if (!origin || !destination || !departureDate) {
                searchResults.textContent = 'Por favor, preencha os campos de origem, destino e data de ida.';
                searchResults.style.color = 'red';
                return;
            }

            searchResults.style.color = 'var(--primary-color)';
            searchResults.innerHTML = `Buscando os melhores voos de <strong>${origin}</strong> para <strong>${destination}</strong>... ✈️`;


            setTimeout(() => {
                searchResults.innerHTML = '';
            }, 5000);
        });
    }


    const menuHamburguer = document.querySelector(".menu-hamburguer");
    const menuNav = document.querySelector(".menu-nav");

    if (menuHamburguer && menuNav) {
        const iconeMenu = menuHamburguer.querySelector("i");
        menuHamburguer.addEventListener("click", () => {
            menuNav.classList.toggle("ativo");

            if (menuNav.classList.contains("ativo")) {
                iconeMenu.classList.remove("fa-bars");
                iconeMenu.classList.add("fa-xmark");
            } else {
                iconeMenu.classList.remove("fa-xmark");
                iconeMenu.classList.add("fa-bars");
            }
        });
    }
});