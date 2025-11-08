document.addEventListener('DOMContentLoaded', () => {
    // --- Dados do Cardápio ---
    const menuItems = [
        {
            id: 'pizza-calabresa',
            name: 'Calabresa',
            description: 'Molho de tomate, mussarela e calabresa fatiada.',
            price: 30.00,
            image: 'img/calabresa.png',
            category: 'pizzas'
        },
        {
            id: 'pizza-frango-catupiry',
            name: 'Frango com Catupiry',
            description: 'Molho de tomate, mussarela, frango desfiado e Catupiry.',
            price: 30.00,
            image: 'img/FrangoC.png',
            category: 'pizzas'
        },
        {
            id: 'pizza-portuguesa',
            name: 'Portuguesa',
            description: 'Molho, mussarela, presunto, ovo, cebola, azeitona e pimentão.',
            price: 30.00,
            image: 'img/portuguesa1.png',
            category: 'pizzas'
        },
        {
            id: 'pizza-marguerita',
            name: 'Marguerita',
            description: 'Molho de tomate, mussarela, tomate e manjericão fresco.',
            price: 30.00,
            image: 'img/Marguerita1.png',
            category: 'pizzas'
        },
        {
            id: 'pizza-carne-de-sol-com-banana',
            name: 'Carne de Sol com Banana da Terra',
            description: 'Molho de tomate, mussarela, Carne de Sol e Banana da Terra.',
            price: 30.00,
            image: 'img/carnedesol.png',
            category: 'pizzas'
        },
        {
            id: 'pizza-4-queijos',
            name: '4 queijos',
            description: 'Molho de tomate, mussarela, provolone, gorgonzola, requeijão cremoso e Orégano.',
            price: 30.00,
            image: 'img/Marguerita1.png',
            category: 'pizzas'
        },
        {
            id: 'coca-cola',
            name: 'Coca-Cola 1L',
            description: 'Refrigerante Coca-Cola 2 Litros.',
            price: 12.00,
            image: 'img/cocalitro.jpg',
            category: 'bebidas'
        },
        {
            id: 'guarana',
            name: 'Guaraná Antártica 1L',
            description: 'Refrigerante Guaraná Antártica 1 Litro.',
            price: 10.00,
            image: 'img/guarana1.jpg',
            category: 'bebidas'
        },
        {
            id: 'cocalata',
            name: 'Coca Lata',
            description: 'Lata 350ml.',
            price: 6.00,
            image: 'img/cocalata.webp',
            category: 'bebidas'
        },
        {
            id: 'cocazerolata',
            name: 'Coca Zero Lata',
            description: 'Lata 350ml.',
            price: 6.00,
            image: 'img/cocazerolata.webp',
            category: 'bebidas'
        },
        {
            id: 'guaranalata',
            name: 'Guaraná Lata',
            description: 'Lata 350ml.',
            price: 5.00,
            image: 'img/guarana.webp',
            category: 'bebidas'
        },
        {
            id: 'guaranazerolata',
            name: 'Guaraná Zero Lata',
            description: 'Lata 350ml.',
            price: 5.00,
            image: 'img/guaranazero.webp',
            category: 'bebidas'
        },
        {
            id: 'fantallata',
            name: 'Fanta Laranja Lata',
            description: 'Lata 350ml.',
            price: 5.00,
            image: 'img/fantal.webp',
            category: 'bebidas'
        },
        {
            id: 'fantaulata',
            name: 'Fanta Uva Lata',
            description: 'Lata 350ml.',
            price: 5.00,
            image: 'img/fantau.webp',
            category: 'bebidas'
        },
        {
            id: 'agua',
            name: 'Água Mineral',
            description: 'Água mineral sem gás 500ml.',
            price: 3.00,
            image: 'img/aguas.jpg',
            category: 'bebidas'
        },
        {
            id: 'agua',
            name: 'Água Mineral Com Gás',
            description: 'Água mineral Com gás 500ml.',
            price: 4.00,
            image: 'img/aguac.png',
            category: 'bebidas'
        },
        {
            id: 'pudim',
            name: 'Pudim',
            description: 'Pudim individual',
            price: 8.00,
            image: 'img/pudim.jpg',
            category: 'sobremesas'
        },
        {
            id: 'cookies',
            name: 'Cookies',
            description: 'Cookies 40g',
            price: 18.00,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhX_VfF0Q_n_H8f6nK2Q0Xj-A_R_5b0g-Aig&s',
            category: 'sobremesas'
        }
    ];

    let cart = []; // Array para armazenar os itens do carrinho

    // --- Referências aos Elementos HTML ---
    const pizzaItemsContainer = document.getElementById('pizza-items');
    const drinkItemsContainer = document.getElementById('drink-items');
    const dessertItemsContainer = document.getElementById('dessert-items');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const checkoutButton = document.getElementById('checkout-button');
    const clearCartButton = document.getElementById('clear-cart-button');
    const emptyCartMessage = document.getElementById('empty-cart-message');

    // --- Funções do Cardápio ---

    // Função para renderizar os itens do cardápio na página
    function renderMenuItems() {
        // Limpa os containers antes de adicionar novos itens
        pizzaItemsContainer.innerHTML = '';
        drinkItemsContainer.innerHTML = '';
        dessertItemsContainer.innerHTML = '';

        menuItems.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('menu-item'); // Adiciona a classe CSS para estilização
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h4>${item.name}</h4>
                <p class="description">${item.description}</p>
                <p class="price">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                <button class="btn primary-btn add-to-cart-btn" data-id="${item.id}">Adicionar ao Carrinho</button>
            `;
            // Adiciona o item ao container da categoria correta
            if (item.category === 'pizzas') {
                pizzaItemsContainer.appendChild(itemDiv);
            } else if (item.category === 'bebidas') {
                drinkItemsContainer.appendChild(itemDiv);
            } else if (item.category === 'sobremesas') {
                dessertItemsContainer.appendChild(itemDiv);
            }
        });

        // Adiciona listeners de evento para os botões "Adicionar ao Carrinho"
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = event.target.dataset.id; // Pega o ID do item do atributo data-id
                addItemToCart(itemId);
            });
        });
    }

    // --- Funções do Carrinho ---

    // Adiciona um item ao carrinho ou aumenta sua quantidade se já existir
    function addItemToCart(itemId) {
        const existingItem = cart.find(item => item.id === itemId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            const menuItem = menuItems.find(item => item.id === itemId);
            if (menuItem) {
                cart.push({ ...menuItem, quantity: 1 }); // Adiciona uma cópia do item com quantidade 1
            }
        }
        updateCartDisplay(); // Atualiza a visualização do carrinho
    }

    // Atualiza a quantidade de um item no carrinho (aumenta ou diminui)
    function updateItemQuantity(itemId, change) {
        const item = cart.find(i => i.id === itemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeItemFromCart(itemId); // Remove se a quantidade for 0 ou menos
            } else {
                updateCartDisplay();
            }
        }
    }

    // Remove um item completamente do carrinho
    function removeItemFromCart(itemId) {
        cart = cart.filter(item => item.id !== itemId);
        updateCartDisplay();
    }

    // Renderiza o conteúdo do carrinho e calcula o total
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = ''; // Limpa o carrinho antes de redesenhar
        let total = 0;

        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block'; // Mostra mensagem de carrinho vazio
            checkoutButton.disabled = true; // Desabilita o botão de finalizar
            clearCartButton.disabled = true; // Desabilita o botão de limpar
        } else {
            emptyCartMessage.style.display = 'none'; // Esconde mensagem de carrinho vazio
            checkoutButton.disabled = false; // Habilita o botão de finalizar
            clearCartButton.disabled = false; // Habilita o botão de limpar

            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="item-info">
                        <h5>${item.name}</h5>
                        <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div class="quantity-controls">
                        <button class="decrease-quantity" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-quantity" data-id="${item.id}">+</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemDiv);
                total += item.price * item.quantity; // Soma para o total
            });
        }

        cartTotalSpan.textContent = total.toFixed(2).replace('.', ','); // Exibe o total formatado

        // Adiciona listeners para os botões de controle de quantidade no carrinho
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = event.target.dataset.id;
                updateItemQuantity(itemId, -1);
            });
        });

        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', (event) => {
                const itemId = event.target.dataset.id;
                updateItemQuantity(itemId, 1);
            });
        });
    }

    // --- Eventos de Ação ---

    // Evento para o botão "Finalizar Pedido" (com integração WhatsApp)
    checkoutButton.addEventListener('click', () => {
        if (cart.length > 0) {
            let orderSummary = "Olá, gostaria de fazer o seguinte pedido:\n\n";
            let total = 0;

            cart.forEach(item => {
                // Formata cada item para a mensagem do WhatsApp
                orderSummary += `- ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
                total += item.price * item.quantity;
            });

            orderSummary += `\nTotal do Pedido: R$ ${total.toFixed(2).replace('.', ',')}`;
            orderSummary += `\n\nPor favor, me informe o tempo de entrega e as formas de pagamento disponíveis.`;

            // --- IMPORTANTE: SUBSTITUA '5541999998888' PELO NÚMERO DA PIZZARIA ---
            // Formato: CódigoDoPaísDDDNumero (ex: 55 para Brasil, 41 para DDD, e o número de 9 dígitos)
            const whatsappNumber = '5563992766179'; // <--- ALTERE ESTE NÚMERO!
            const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderSummary)}`;

            // Abre o link do WhatsApp em uma nova aba/janela
            window.open(whatsappLink, '_blank');

            // Opcional: Pergunta se o usuário deseja limpar o carrinho após enviar para o WhatsApp
            if (confirm('Seu pedido foi preparado para envio no WhatsApp. Deseja limpar seu carrinho agora?')) {
                cart = []; // Limpa o carrinho
                updateCartDisplay(); // Atualiza a visualização do carrinho
            }

        } else {
            alert('Seu carrinho está vazio! Adicione alguns itens antes de finalizar o pedido.');
        }
    });

    // Evento para o botão "Limpar Carrinho"
    clearCartButton.addEventListener('click', () => {
        if (confirm('Tem certeza que deseja limpar todo o carrinho?')) {
            cart = []; // Esvazia o array do carrinho
            updateCartDisplay(); // Atualiza a visualização do carrinho
        }
    });

    // --- Inicialização ---
    renderMenuItems(); // Carrega os itens do cardápio ao iniciar
    updateCartDisplay(); // Inicializa a visualização do carrinho (vazio ou com itens salvos se houvesse persistência)
});