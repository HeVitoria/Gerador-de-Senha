const botaoTema = document.querySelector('#botao-tema');

botaoTema.addEventListener('click', () => {
    // Alterna a classe tema-claro no HTML
    document.body.classList.toggle('tema-claro');
    
    // Altera o texto do botão para combinar com o estado atual do tema amarelo
    if (document.body.classList.contains('tema-claro')) {
        botaoTema.textContent = '🟡 Modo Escuro';
    } else {
        botaoTema.textContent = '⭐ Modo Cyber Amarelo';
    }
});

// --- DAQUI PARA BAIXO SEGUE O SEU CÓDIGO ANTERIOR DE MELHORAR SENHA ---
const campoSenhaOriginal = document.querySelector('#campo-senha');
const campoSenhaMelhorada = document.querySelector('#campo-senha-melhorada');
const forcaSenha = document.querySelector('.forca');
const valorEntropia = document.querySelector('.entropia');

campoSenhaOriginal.addEventListener('input', avaliarEMelhorarSenha);

function avaliarEMelhorarSenha() {
    const senhaOriginal = campoSenhaOriginal.value;
    
    if (senhaOriginal.length === 0) {
        campoSenhaMelhorada.value = '';
        forcaSenha.className = 'forca fraca';
        valorEntropia.textContent = '';
        return;
    }

    const tamanhoAlfabeto = calcularBaseAlfabeto(senhaOriginal);
    let entropia = senhaOriginal.length * Math.log2(tamanhoAlfabeto);
    if (isNaN(entropia) || entropia === 0) entropia = 1;

    classificaSenha(entropia);

    const senhaMelhorada = gerarVersaoMelhorada(senhaOriginal);
    campoSenhaMelhorada.value = senhaMelhorada;
}

function calcularBaseAlfabeto(senha) {
    let base = 0;
    if (/[a-z]/.test(senha)) base += 26;
    if (/[A-Z]/.test(senha)) base += 26;
    if (/[0-9]/.test(senha)) base += 10;
    if (/[^a-zA-Z0-9]/.test(senha)) base += 15;
    return base === 0 ? 1 : base;
}

function gerarVersaoMelhorada(senha) {
    const substituicoes = {
        'a': '@', 'A': '4', 'e': '3', 'E': '3', 'i': '!', 'I': '1',
        'o': '0', 'O': '0', 's': '$', 'S': '5', 't': '7', 'T': '7'
    };

    let novaSenha = '';

    for (let i = 0; i < senha.length; i++) {
        const caractereAtual = senha[i];
        if (substituicoes[caractereAtual] && Math.random() > 0.5) {
            novaSenha += substituicoes[caractereAtual];
        } else {
            novaSenha += caractereAtual;
        }
    }

    const caracteresExtras = 'P@$$w0rd!#%&*0123456789ABCDEF';
    while (novaSenha.length < 14) {
        const indiceAleatorio = Math.floor(Math.random() * caracteresExtras.length);
        novaSenha += caracteresExtras[indiceAleatorio];
    }

    return novaSenha;
}

function classificaSenha(entropia) {
    forcaSenha.classList.remove('fraca', 'media', 'forte');
    
    if (entropia > 57) {
        forcaSenha.classList.add('forte');
    } else if (entropia > 35) {
        forcaSenha.classList.add('media');
    } else {
        forcaSenha.classList.add('fraca');
    }
    
    const dias = Math.floor(2 ** entropia / (100e6 * 60 * 60 * 24));
    if (dias < 1) {
        valorEntropia.textContent = "Sua senha original pode ser descoberta em poucos minutos por um computador.";
    } else {
        valorEntropia.textContent = `Um computador levaria cerca de ${dias.toLocaleString('pt-BR')} dias para descobrir sua senha original.`;
    }
}