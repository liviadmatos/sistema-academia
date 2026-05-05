const API_BASE_URL = 'https://pro-shape.vercel.app'; // <--- COLOQUE SUA URL AQUI

let editandoId = null;

// --- INICIALIZAÇÃO ---
document.addEventListener('DOMContentLoaded', () => {
    // Pega os elementos DENTRO do DOMContentLoaded para garantir que estão carregados
    const telaLogin = document.getElementById('telaLogin');
    const telaAdmin = document.getElementById('telaAdmin');
    const loginForm = document.getElementById('formLogin');
    const msgErroLogin = document.getElementById('mensagemErroLogin');
    const formAluno = document.getElementById('formAluno');
    const tabelaAlunos = document.getElementById('alunosBody');
    const mainHeader = document.getElementById('mainHeader');
    
    // Se esses elementos não existem no HTML, comente ou remova para não dar erro
    const buscarInput = document.getElementById('buscar'); 
    const btnLogout = document.getElementById('btnLogout');
    const userInfo = document.getElementById('userInfo');

    // Ajuste das Seções (No seu HTML atual, o admin está dentro de 'adminSection')
    const loginSection = document.getElementById('telaLogin'); 
    const adminSection = document.getElementById('adminSection');

    const formTitle = document.getElementById('formTitle');
    const btnCancelar = document.getElementById('btnCancelar');

    let tokenAtual = localStorage.getItem('adminToken') || null;
    let alunos = [];
    
    // Função para mostrar/ocultar telas


    function capitalizarNome(nome) {
    if (!nome) return '';
    return nome.toLowerCase().split(' ')
        .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
        .join(' ');
}

    function iniciarApp() {
        if (tokenAtual) {
            mostrarPainelAdmin();
            carregarAlunos();
        } else {
            mostrarLogin();
        }
    }
    
    iniciarApp();

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        
        // Capturando os dados digitados
        const usuario = document.getElementById('usuario').value;
        const senha = document.getElementById('password').value;

        try {
            // 🎯 [PASSO 2: Lacuna de Rota da API e Dados JSON]
            // Complete com a string do endpoint de login e depois monte o objeto de envio
            // Dica: O backend pede explicitamente as chaves "usuario" e "senha"
            const resposta = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ senha: senha, usuario: usuario }) 
            });

            if (resposta.ok) {
                const dados = await resposta.json(); 
                
                tokenAtual = dados.token;
                console.log("logado com o token: ",tokenAtual)
                // 🎯 [PASSO 3: Lacuna do Storage do Navegador]
                // Como guardamos essa credencial (tokenAtual) de forma definitiva no navegador?
                localStorage.setItem('adminToken', tokenAtual); 
                
                loginForm.reset(); 
                mostrarPainelAdmin();
                carregarAlunos(); 
            } else {
                msgErroLogin.textContent = 'Usuário ou senha incorretos. Tente novamente.';
                msgErroLogin.classList.remove('hidden');
            }
        } catch (erro) {
            console.error("Erro:", erro);
            msgErroLogin.textContent = 'Erro ao conectar com o servidor. Tente novamente.';
            msgErroLogin.classList.remove('hidden');
        }
    });
    btnLogout.addEventListener('click', () => {
        tokenAtual = null;
        
        // Tira o token do navegador
        localStorage.removeItem('adminToken');
        mostrarLogin(); 
    });


    // ==========================================
    // 2. CRUD: READ (Carregar lista de alunos)
    // ==========================================
    async function carregarAlunos() {
        try {
            // 🎯 [PASSO 4: Lacuna da Rota Privada]
            // Substitua pelo endpoint principal que recupera os dados na API
            const resposta = await fetch(`${API_BASE_URL}/alunos`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${tokenAtual}`
                }
            });

            if (resposta.status === 401 || resposta.status === 403) {
                alert("Sua sessão expirou ou token inválido.");
                btnLogout.click();
                return;
            }

            if (resposta.ok) {
                alunos = await resposta.json(); 
                renderizarTabela(); 
            } else {
                console.error("Falha ao encontrar alunos.");
            }
        } catch (erro) {
            console.error("Erro:", erro);
        }
    }

    function renderizarTabela() {
    tabelaAlunos.innerHTML = ''; 

    alunos.forEach(aluno => {
        const tr = document.createElement('tr');
        
        // Aplicando a capitalização aqui no ${aluno.nome}
        tr.innerHTML = `
            <td class="px-6 py-4 text-sm text-gray-800">${aluno.id}</td>
            <td class="px-6 py-4 text-sm text-gray-800">${capitalizarNome(aluno.nome)}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${aluno.status}</td>
            <td class="px-6 py-4 text-sm text-gray-600">${aluno.cpf || 'Não informado'}</td>
            <td class="px-6 py-4 text-right text-sm font-medium">
                <button onclick="editarAluno('${aluno.id}')" class="btn-edit">Editar</button>
                <button onclick="deletarAluno('${aluno.id}')" class="btn-delete">Excluir</button>
            </td>
        `;
        tabelaAlunos.appendChild(tr);
    });
}

    // ==========================================
    // 3. CRUD: CREATE e UPDATE
    // ==========================================
    formAluno.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('alunoId').value;
        const nome = document.getElementById('nome').value;
        const status = document.getElementById('status').value;
        const cpf = document.getElementById('cpf').value;
        
        if (cpf.length !== 11) {
        alert("O CPF deve ter exatamente 11 números (apenas números).");
        return;}
        
        console.log("Aluno id ", id)
        const alunoData = { nome, status, cpf };
        console.log(alunoData)
        
        
        
        try {
            let url = `${API_BASE_URL}/cadastro`;
            let metodoHTTP = 'POST';

            if (id) {
                url = `${API_BASE_URL}/alunos/${id}`;
                metodoHTTP = 'PATCH'; 
            }

            console.log("URL: ", url, "Metodo: ", metodoHTTP)

            const respostaApi = await fetch(url, {
                method: metodoHTTP,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${tokenAtual}` 
                },
                body: JSON.stringify(alunoData)
            });
            console.log(respostaApi)

            if (respostaApi.ok) {
                alert(id ? "Aluno atualizado com sucesso!" : "Aluno adicionado com sucesso!");
                limparFormulario();
                carregarAlunos(); 
            } else {
                alert("Falha ao salvar aluno");
            }
        } catch (erro) {
            console.error("Erro:", erro);
        }
    });

    function editarAluno(id) {
        const aluno = alunos.find(c => String(c.id) === String(id)); 
        
        if (aluno) {
            document.getElementById('alunoId').value = aluno.id;
            document.getElementById('status').value = aluno.status;
            document.getElementById('nome').value = aluno.nome;
            document.getElementById('cpf').value = aluno.cpf;
            

            formTitle.textContent = "Editar aluno";
            btnCancelar.classList.remove('hidden');
        }
    }

    btnCancelar.addEventListener('click', limparFormulario);

    function limparFormulario() {
        formAluno.reset();
        document.getElementById('alunoId').value = '';
        formTitle.textContent = "Novo aluno";
        btnCancelar.classList.add('hidden');
    }


    // ==========================================
    // 4. CRUD: DELETE
    // ==========================================
    async function deletarAluno(id) {
        if (!confirm("Tem certeza que deseja excluir este aluno?")) return;

        try {
            const resposta = await fetch(`${API_BASE_URL}/alunos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${tokenAtual}`
                }
            });

            if (resposta.ok) {
                carregarAlunos(); 
            } else {
                alert("Falha ao excluir aluno.");
            }
        } catch (erro) {
            console.error("Erro ao excluir:", erro);
        }
    }


    // ==========================================
    // CONTROLE DE TELA
    // ==========================================
   function mostrarLogin() {
    loginSection.classList.remove('hidden');
    adminSection.classList.add('hidden');
    mainHeader.classList.add('hidden'); // <--- Esconde o header no login
    userInfo.classList.add('hidden');
    msgErroLogin.classList.add('hidden');
}

    function mostrarPainelAdmin() {
        loginSection.classList.add('hidden');
        adminSection.classList.remove('hidden');
        mainHeader.classList.remove('hidden'); // <--- Mostra o header no painel
        telaAdmin.classList.add('ativa');
        userInfo.classList.remove('hidden');
}

   

    window.editarAluno = function(id) {
    // Busca o aluno no array 'alunos' que foi preenchido no carregarAlunos
        const aluno = alunos.find(c => String(c.id) === String(id)); 
    
        if (aluno) {
            document.getElementById('alunoId').value = aluno.id;
            document.getElementById('status').value = aluno.status;
            document.getElementById('nome').value = aluno.nome;
            document.getElementById('cpf').value = aluno.cpf;
            
            // Troca para a aba de cadastro automaticamente para editar
            document.getElementById('btnAbaCadastro').click();

            const formTitle = document.getElementById('formTitle');
            const btnCancelar = document.getElementById('btnCancelar');
            formTitle.textContent = "Editar aluno";
            btnCancelar.classList.remove('hidden');
        }
    };

    window.deletarAluno = async function(id) {
        if (!confirm("Tem certeza que deseja excluir este aluno?")) return;

        try {
            const resposta = await fetch(`${API_BASE_URL}/alunos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}` // Garante que o token atualizado seja enviado
                }
            });

            if (resposta.ok) {
                // Recarrega a lista após excluir
                location.reload(); // Forma mais simples de atualizar a lista e o estado
            } else {
                const erro = await resposta.json();
                alert("Falha ao excluir aluno: " + (erro.message || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro ao excluir:", erro);
        }
};

window.editarAluno = function(id) {
    const aluno = alunos.find(c => String(c.id) === String(id)); 

    if (aluno) {
        document.getElementById('alunoId').value = aluno.id;
        document.getElementById('status').value = aluno.status;
        document.getElementById('nome').value = aluno.nome;
        document.getElementById('cpf').value = aluno.cpf;
        
        // Em vez de clicar na aba, apenas leva o foco para o formulário
        document.getElementById('formTitle').textContent = "Editar aluno";
        document.getElementById('btnCancelar').classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Opcional: rola para o topo onde está o form
    }
};



    iniciarApp();
    
});

