 const loginScreen = document.getElementById('login-screen');
        const registerScreen = document.getElementById('register-screen');
        const homeScreen = document.getElementById('home-screen');
        const loginUserIn = document.getElementById('loginUser');
        const loginPassIn = document.getElementById('loginPass');
        let tarefas = [];

        function mostrarTela(tela) {
            loginScreen.classList.add('d-none-custom');
            registerScreen.classList.add('d-none-custom');
            homeScreen.classList.add('d-none-custom');
            
            tela.classList.remove('d-none-custom');
        }

        function irParaCadastro() {
            mostrarTela(registerScreen);
        }

        function irParaLogin() {
            mostrarTela(loginScreen);
        }
        
    
        function fazerLogin(event) {
            const user = loginUserIn.value;
            const pass = loginPassIn.value;
            event.preventDefault();
        
            if (user === 'admin' && pass === '123') {
                mostrarTela(homeScreen);
                limparLogin();
            } 
            else if(user === '' || pass ===''){
                alert("Os campos são obrigatorios, verifique se você digitou todos eles.")
            }
            else if(user !== "admin"){
                alert("Você digitou o nome do usuário errado.")
            }
            else if(pass !== '123'){
                alert("Você digitou a senha errada.")
            }
            else {
                alert("Usuário ou senha não encontrados!");
            }

        }

        function limparLogin() {
            loginUserIn.value = '';
            loginPassIn.value = '';
        }

        function fazerCadastro(event) {
            event.preventDefault();
            const nome = regNome.value.trim();
            const email = regEmail.value.trim();
            const user = regUser.value.trim();
            const senha = regPass.value;
            const confirma = document.getElementById('regPassConfirm').value;
          
            if(nome===''){
                alert("Você deve preenche o campo do nome!")
            }
            else if(nome.length < 3 ){
                alert("O nome deve ter pelo menos 3 caracteres");
            }
             else if(email===''){
                alert("Digite no campo do e-mail!");

            }
            else if(!email.includes("@") || !email.includes(".")){
                alert("Digite um e-mail válido!");

            }
            else if(user === ''){
                alert("Preencha o campo de usuário!");
            }
            else if(senha=== ''){
                alert(" Preencha o campo da senha");
            }
            else if(senha.length < 8){
                alert(" Sua senha deve ter no mínimo 8 caracteres");
            }
            else if(confirma !== senha){
                alert(" As senhas são diferentes!");
            }
            else{ 
            alert("Cadastro realizado com sucesso!"); 
            mostrarTela(homeScreen);

            document.getElementById('regNome').value = '';
            document.getElementById('regEmail').value = '';
            document.getElementById('regUser').value = '';
            document.getElementById('regPass').value = '';
            document.getElementById('regPassConfirm').value = '';}
        }

        function fazerLogout() {
            mostrarTela(loginScreen);
        }

        function criarTarefa() {
            const titulo = document.getElementById('tituloTarefa').value;
            const descricao = document.getElementById('descTarefa').value;
            const modalTarefa = document.getElementById('modalTarefa');

            
            if (titulo) {
                const lista = document.getElementById('lista-tarefas');
                const novaTarefa = document.createElement('div');
                novaTarefa.classList.add('task-card');
                
                novaTarefa.innerHTML = `
                    <div class="task-title">${titulo}</div>
                    <div class="task-desc">${descricao}</div>
                `;
                novaTarefa.setAttribute('data-bs-toggle', 'modal');
                novaTarefa.setAttribute('data-bs-target', '#modalEditarTarefa');


                novaTarefa.addEventListener('click', () => {
                document.getElementById('tituloEdiatarTarefa').value =
                    novaTarefa.querySelector('.task-title').innerText;

                document.getElementById('descEdiatarTarefa').value =
                    novaTarefa.querySelector('.task-desc').innerText;

                document.getElementById('indiceTarefa').value =
                    Array.from(lista.children).indexOf(novaTarefa);
            });

                lista.appendChild(novaTarefa);

                document.getElementById('tituloTarefa').value = '';
                document.getElementById('descTarefa').value = '';

                const modalEl = document.getElementById('modalTarefa');
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                modalInstance.hide();
            } else {
                alert("Por favor, insira pelo menos um título.");
            }
            const modalEl = document.getElementById('modalTarefa');

            modalEl.addEventListener('hidden.bs.modal', () => {
                document.getElementById('tituloTarefa').value = '';
                document.getElementById('descTarefa').value = '';
        });

        }
       
        function vizualizarTarefa() {
            const titulo = document.getElementById('tituloTarefa').value;
            const descricao = document.getElementById('descTarefa').value;
            const modalEdiatarTarefa = document.getElementById('modalEditarTarefa');

            
            if (titulo) {
                const lista = document.getElementById('lista-tarefas');
                const novaTarefa = document.createElement('div');
                novaTarefa.classList.add('task-card');
                
                novaTarefa.innerHTML = `
                    <div class="task-title">${titulo}</div>
                    <div class="task-desc">${descricao}</div>
                `;
                
                lista.appendChild(novaTarefa);

                document.getElementById('tituloTarefa').value = '';
                document.getElementById('descTarefa').value = '';

                const modalEl = document.getElementById('modalEditarTarefa');
                const modalInstance = bootstrap.Modal.getInstance(modalEl);
                modalInstance.hide();
            } else {
                alert("Por favor, insira pelo menos um título.");
            }
            const modalEl = document.getElementById('modalEditarTarefa');

            modalEl.addEventListener('hidden.bs.modal', () => {
                document.getElementById('tituloTarefa').value = '';
                document.getElementById('descTarefa').value = '';
            });

        } 
        function salvarEdicao() {
        const index = document.getElementById('indiceTarefa').value;
        const lista = document.getElementById('lista-tarefas').children;

        if (index === '') return;

        lista[index].querySelector('.task-title').innerText =
            document.getElementById('tituloEdiatarTarefa').value;

        lista[index].querySelector('.task-desc').innerText =
            document.getElementById('descEdiatarTarefa').value;

        const modalEl = document.getElementById('modalEditarTarefa');
        bootstrap.Modal.getInstance(modalEl).hide();
    }
    function excluirTarefa() {
        const index = document.getElementById('indiceTarefa').value;
        const lista = document.getElementById('lista-tarefas').children;

        if (index === '') return;

        const confirmar = confirm("Tem certeza que deseja excluir esta tarefa?");

        if (confirmar) {
            lista[index].remove();

            const modalEl = document.getElementById('modalEditarTarefa');
            bootstrap.Modal.getInstance(modalEl).hide();
        }
    }

    function concluirTarefa() {
        const index = document.getElementById('indiceTarefa').value;
        const lista = document.getElementById('lista-tarefas').children;

        if (index === '') return;

        const confirmar = confirm("Deseja marcar esta tarefa como concluída?");

        if (confirmar) {
            lista[index].classList.add('concluida');

            const modalEl = document.getElementById('modalEditarTarefa');
            bootstrap.Modal.getInstance(modalEl).hide();
        }
    }

   

        
