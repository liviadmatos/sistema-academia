// PARTE 0: CONFIGURAÇÃO DA API
const API_URL = 'https://pro-shape.vercel.app';

// PARTE 1: CAPTURA
const visor = document.getElementById('display');
const botoesNumeros = document.querySelectorAll('.btn-numero');
const botaoLimpar = document.querySelector('.btn-limpar');
const botaoConfirmar = document.querySelector('.btn-confirmar');

// PARTE 2: LOGICA DE DIGITAÇÃO
botoesNumeros.forEach(botao => {
    botao.addEventListener('click', () => {
        if (visor.value.length < 11) {
            visor.value += botao.innerText;
        }
    });
});

// PARTE 3: LIMPAR
botaoLimpar.addEventListener('click', () => {
    visor.value = "";
});

// PARTE 4: CONFIRMAR
botaoConfirmar.addEventListener('click', async () => {
    const cpfFinal = visor.value;

    if (cpfFinal.length === 11) {
        try {
            const response = await fetch(`${API_URL}/alunos/cpf/${cpfFinal}`);

            if (response.ok) {
                const aluno = await response.json();

                // Lógica de verificação de status
                // O .toLowerCase() ajuda a evitar erros se o banco retornar "Ativo" ou "ATIVO"
                if (aluno.status && aluno.status.toLowerCase() === "ativo") {
                    mostrarMensagem(`Usuário liberado: ${aluno.nome}`);
                } else {
                    mostrarMensagem(`Usuário bloqueado. Status: ${aluno.status || 'Não informado'}`);
                }

                visor.value = ""; // Limpa o visor após a operação

            } else {
                mostrarMensagem("CPF não encontrado no sistema");
            }
        } catch (erro) {
            console.error('Erro:', erro);
            mostrarMensagem("Erro ao conectar com o servidor");
        }
    } else {
        mostrarMensagem("CPF incompleto! Digite os 11 números.");
    }

    function mostrarMensagem(texto, tipo = 'sucesso') {
    const toast = document.getElementById('toast');
    toast.textContent = texto;
    toast.className = `toast ${tipo}`; // Define se é sucesso ou erro
    
    // Mostra o toast
    toast.classList.remove('hidden');

    // Esconde automaticamente após 3 segundos
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}
}); 