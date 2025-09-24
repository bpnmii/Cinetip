        const movies = [
            { 
                id: 1, 
                title: "A Culpa é das Estrelas", 
                image: "imagens/aculpaedasestrelas.jpg", 
                description: "Baseado no aclamado romance de John Green. Dois adolescentes que se conhecem em um grupo de apoio para pacientes com câncer embarcam em uma jornada emocionante.", 
                price: 25.00 
            },
            { 
                id: 2, 
                title: "Capitão América", 
                image: "imagens/capitao.jpg", 
                description: "Marvel Studios apresenta: Capitão América em 'Admirável Mundo Novo'. Uma aventura épica do herói escudo.", 
                price: 27.00 
            },
            { 
                id: 3, 
                title: "Jurassic World: Recomeço", 
                image: "imagens/dinossauro.jpg", 
                description: "Os dinossauros estão de volta em uma aventura épica. O parque está aberto novamente com novas espécies e perigos.", 
                price: 26.00 
            },
            { 
                id: 4, 
                title: "Dragão", 
                image: "imagens/dragao.jpg", 
                description: "Uma emocionante aventura fantástica com Katrick Drake em um mundo repleto de criaturas mágicas e desafios épicos.", 
                price: 22.00 
            },
            { 
                id: 5, 
                title: "Esquema de Risco", 
                image: "imagens/esquemaderisco.jpg", 
                description: "Do mesmo diretor de Sherlock Holmes e Magnatas do Crime. Um thriller de ação com Jason Statham e um elenco estelar.", 
                price: 24.00 
            },
            { 
                id: 6, 
                title: "Quarteto Fantástico", 
                image: "imagens/fantastico.jpg", 
                description: "Os super-heróis mais fantásticos da Marvel retornam em uma nova aventura repleta de ação e poderes especiais.", 
                price: 23.00 
            },
            { 
                id: 7, 
                title: "Homem-Aranha: Sem Volta Para Casa", 
                image: "imagens/Homemaranha.jpg", 
                description: "Versão estendida do épico filme do Homem-Aranha. Peter Parker enfrenta desafios multiversais.", 
                price: 28.00 
            },
            { 
                id: 8, 
                title: "Hora do Mal", 
                image: "imagens/horadomal.png", 
                description: "Do diretor de Barbarian. Um thriller de terror sobre crianças que desaparecem misteriosamente à mesma hora todas as noites.", 
                price: 21.00 
            },
            { 
                id: 9, 
                title: "Jumanji: O Próximo Nível", 
                image: "imagens/jumanji.jpg", 
                description: "Dwayne Johnson e um elenco estelar retornam para outra aventura no perigoso mundo de Jumanji.", 
                price: 25.00 
            },
            { 
                id: 10, 
                title: "Turma da Mônica", 
                image: "imagens/monica.jpg", 
                description: "É possível crescer sem deixar de ser criança. As aventuras da turma mais amada do Brasil nos cinemas.", 
                price: 18.00 
            }
        ];

        
        const snacks = [
            { id: 1, name: "Pipoca Grande", image: "imagens/PipocaG.jpg", price: 15.00 },
            { id: 2, name: "Pipoca Média", image: "imagens/PipocaM.jpg", price: 12.00 },
            { id: 3, name: "Refrigerante 500ml", image: "imagens/Refri500.jpg", price: 8.00 },
            { id: 4, name: "Refrigerante 300ml", image: "imagens/refri300.jpg", price: 6.00 },
            { id: 5, name: "Chocolate", image: "imagens/Chocolate.jpeg", price: 7.00 },
            { id: 6, name: "Balas Variadas", image: "imagens/balas.jpg", price: 5.00 },
            { id: 7, name: "Nachos com Queijo", image: "imagens/nachos.jpg", price: 14.00 },
            { id: 8, name: "Hot Dog", image: "imagens/hotdog.jpeg", price: 10.00 }
        ];

     
        let cart = [];

       
        function loadMovies() {
            const movieList = document.getElementById('movieList');
            movieList.innerHTML = '';
            
            movies.forEach(movie => {
                const movieCard = `
                    <div class="col-md-6 col-lg-4 col-xl-3">
                        <div class="card movie-card">
                            <img src="${movie.image}" class="card-img-top movie-poster" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/300x450/0d253f/ffffff?text=Poster+Não+Disponível'">
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title movie-title">${movie.title}</h5>
                                <p class="card-text movie-description flex-grow-1">${movie.description}</p>
                                <div class="d-flex justify-content-between align-items-center mt-auto">
                                    <span class="h5 mb-0 text-primary">R$ ${movie.price.toFixed(2)}</span>
                                    <button class="btn btn-primary btn-sm" onclick="addToCart('movie', ${movie.id})">
                                        <i class="fas fa-ticket-alt"></i> Comprar Ingresso
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                movieList.innerHTML += movieCard;
            });
        }

       
        function loadSnacks() {
            const snackList = document.getElementById('snackList');
            snackList.innerHTML = '';
            
            snacks.forEach(snack => {
                const snackCard = `
                    <div class="col-md-6 col-lg-4 col-xl-3">
                        <div class="snack-card">
                            <img src="${snack.image}" class="snack-img" alt="${snack.name}" onerror="this.src='https://via.placeholder.com/150/90cea1/0d253f?text=Imagem+Não+Disponível'">
                            <h5>${snack.name}</h5>
                            <p class="h5 text-primary">R$ ${snack.price.toFixed(2)}</p>
                            <button class="btn btn-primary btn-sm" onclick="addToCart('snack', ${snack.id})">
                                <i class="fas fa-cart-plus"></i> Adicionar
                            </button>
                        </div>
                    </div>
                `;
                snackList.innerHTML += snackCard;
            });
        }

       
        function addToCart(type, id) {
            let item;
            if (type === 'movie') {
                item = movies.find(movie => movie.id === id);
            } else {
                item = snacks.find(snack => snack.id === id);
            }
            
            if (item) {
                const existingItem = cart.find(cartItem => cartItem.id === item.id && cartItem.type === type);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        id: item.id,
                        name: item.title || item.name,
                        price: item.price,
                        type: type,
                        quantity: 1
                    });
                }
                
                updateCart();
                
              
                showToast(`${item.title || item.name} adicionado ao carrinho!`);
            }
        }

      
        function showToast(message) {
           
            const existingToasts = document.querySelectorAll('.toast-container');
            existingToasts.forEach(toast => toast.remove());
            
            const toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            toastContainer.innerHTML = `
                <div class="toast show" role="alert">
                    <div class="toast-header">
                        <i class="fas fa-check-circle text-success me-2"></i>
                        <strong class="me-auto">Cinetip</strong>
                        <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                    </div>
                    <div class="toast-body">
                        ${message}
                    </div>
                </div>
            `;
            document.body.appendChild(toastContainer);
            
           
            setTimeout(() => {
                toastContainer.remove();
            }, 3000);
        }

      
        function updateCart() {
            const cartItems = document.getElementById('cartItems');
            const cartCount = document.getElementById('cartCount');
            const cartTotal = document.getElementById('cartTotal');
            
            cartItems.innerHTML = '';
            let total = 0;
            let count = 0;
            
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                count += item.quantity;
                
                const cartItem = `
                    <div class="cart-item">
                        <div class="d-flex justify-content-between">
                            <div>
                                <h6>${item.name}</h6>
                                <small class="text-muted">R$ ${item.price.toFixed(2)} x ${item.quantity}</small>
                            </div>
                            <div>
                                <span class="fw-bold">R$ ${itemTotal.toFixed(2)}</span>
                                <button class="btn btn-sm btn-outline-danger ms-2" onclick="removeFromCart(${index})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                cartItems.innerHTML += cartItem;
            });
            
            cartCount.textContent = count;
            cartTotal.textContent = total.toFixed(2);
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-muted text-center">Seu carrinho está vazio.</p>';
            }
        }

       
        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCart();
            showToast('Item removido do carrinho.');
        }

        
        document.getElementById('checkoutBtn').addEventListener('click', function() {
            if (cart.length === 0) {
                showToast('Seu carrinho está vazio!');
                return;
            }
            
            
            const loginLink = document.querySelector('a[data-bs-target="#loginModal"]');
            if (loginLink.textContent.includes('Entrar')) {
                showToast('Por favor, faça login antes de finalizar a compra.');
                const modal = new bootstrap.Modal(document.getElementById('loginModal'));
                modal.show();
                return;
            }
            
           
            const total = document.getElementById('cartTotal').textContent;
            showToast(`Compra no valor de R$ ${total} realizada com sucesso! Obrigado por escolher o Cinetip.`);
            cart = [];
            updateCart();
            
           
            const offcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
            offcanvas.hide();
        });

        
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
           
            if (email && password) {
                showToast('Login realizado com sucesso!');
               
                const loginLink = document.querySelector('a[data-bs-target="#loginModal"]');
                loginLink.innerHTML = `<i class="fas fa-user"></i> ${email.split('@')[0]}`;
                
                const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                modal.hide();
            } else {
                showToast('Por favor, preencha todos os campos.');
            }
        });

        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;
            
          
            if (password !== confirmPassword) {
                showToast('As senhas não coincidem!');
                return;
            }
            
            if (name && email && password) {
                showToast('Cadastro realizado com sucesso! Faça login para continuar.');
                
                const loginTab = new bootstrap.Tab(document.querySelector('#loginTabs a[href="#login"]'));
                loginTab.show();
                
               
                document.getElementById('loginEmail').value = email;
            } else {
                showToast('Por favor, preencha todos os campos.');
            }
        });

      
        document.addEventListener('DOMContentLoaded', function() {
            loadMovies();
            loadSnacks();
            updateCart();
        });

        
   