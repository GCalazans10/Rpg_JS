// Elementos da Interface
const textDisplay = document.getElementById("text-display");
const choicesContainer = document.getElementById("choices-container");
const inventarioTxt = document.getElementById("inventario-txt");
const illustration = document.getElementById("illustration");

// Estado Global do Jogo
let inventario = [];

// Base de Dados do RPG (Cenários, Ilustrações e Escolhas)
const codexJogo = {
    inicio: {
        texto: "Você acabou de entrar na nova escola de tecnologia. No primeiro dia de aula, você senta na última fileira. Uma pessoa super estilosa senta ao seu lado, olha o seu notebook e diz: 'Nossa, você programa em Python? Que cringe... ou talvez baseado?'",
        ilustracao: "🏫",
        escolhas: [
            { texto: "😎 'Cringe é você não usar modo escuro.'", proximo: "fase_nerd" },
            { texto: "💖 'Sim! Quer que eu te ensine a criar um bot?'", proximo: "fase_romantico" },
            { texto: "🤡 (Ficar nervoso e derrubar o estojo no chão)", proximo: "fase_desastrado" }
        ]
    },
    fase_nerd: {
        texto: "ROTA: O NERD IRÔNICO. A pessoa ri alto! O professor olha feio para vocês. Ela te passa um bilhete: 'Me encontra no laboratório no intervalo'. Chegando lá, ela te desafia a hackear o Wi-Fi da escola. Você mexe na mochila e acha um item!",
        ilustracao: "📟",
        item: "🔑 Pendrive Bootável",
        escolhas: [
            { texto: "Usar o Pendrive para quebrar a rede.", proximo: "final_hacker" },
            { texto: "Recusar, prefiro não ser expulso.", proximo: "final_careta" }
        ]
    },
    fase_romantico: {
        texto: "ROTA: O ROMÂNTICO TECH. Os olhos dela brilham! 'Sério? Eu sempre quis criar um bot'. Vocês conversam a aula toda sobre códigos e memes. No fim do dia, ela te pede o contato.",
        ilustracao: "💬",
        escolhas: [
            { texto: "Passar o @ do Instagram na hora.", proximo: "final_casal" },
            { texto: "Dizer que só usa o Discord.", proximo: "final_mod" }
        ]
    },
    fase_desastrado: {
        texto: "ROTA: O CLOWN. As canetas rolam por toda a sala. Todo mundo olha para você. A pessoa te ajuda a juntar, ri e te oferece um lanche para quebrar o gelo.",
        ilustracao: "🎒",
        escolhas: [
            { texto: "Aceitar o Doritos, estava faminto.", proximo: "final_amizade", item: "🍕 Doritos" },
            { texto: "Não aceitar comida de estranhos.", proximo: "final_frio" }
        ]
    },
    // Finais Nerd
    final_hacker: {
        texto: "🏆 FINAL DEUS DO HACK: O script funcionou! A senha mudou para 12345. Vocês controlam a infraestrutura e viraram a dupla lendária da escola.",
        ilustracao: "👑",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    },
    final_careta: {
        texto: "😢 FINAL FLOPADO: Ela te achou careta e sem graça. Você passou o resto do ano letivo almoçando sozinho no pátio.",
        ilustracao: "🌧️",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    },
    // Finais Romântico
    final_casal: {
        texto: "💘 FINAL CASAL DO ANO: O Reels de gatinho que você mandou rendeu assunto! Vocês começaram a namorar e a programar juntos.",
        ilustracao: "👩‍💻👨‍💻",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    },
    final_mod: {
        texto: "👾 FINAL DISCORD MODERATOR: Vocês viraram grandes parceiros de guilda e jogos no Discord, mas ela começou a namorar um desenvolvedor Java.",
        ilustracao: "☕",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    },
    // Finais Desastrado
    final_amizade: {
        texto: "🍕 FINAL AMIZADE SINCERA: O Doritos uniu vocês de forma inabalável! Dupla fechada e garantida para todos os trabalhos e TCCs até a formatura.",
        ilustracao: "🤝",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    },
    final_frio: {
        texto: "🥶 FINAL CLIMA FRIO: Ficou um silêncio absurdamente constrangedor na mesa. Ela mudou de cadeira na aula seguinte e nunca mais te olhou.",
        ilustracao: "❄️",
        escolhas: [{ texto: "🔄 Jogar Novamente", proximo: "reiniciar" }]
    }
};

// Função de Efeito de Digitação (Animação de Texto)
function digitarTexto(texto, callback) {
    textDisplay.innerHTML = "";
    let i = 0;
    
    // Cancela cliques nos botões enquanto digita para evitar bugs
    choicesContainer.innerHTML = ""; 

    function frame() {
        if (i < texto.length) {
            textDisplay.innerHTML += texto.charAt(i);
            i++;
            setTimeout(frame, 20); // Velocidade da digitação (20ms)
        } else if (callback) {
            callback(); // Renderiza as opções de escolha quando terminar de digitar
        }
    }
    frame();
}

// Atualiza a Fase Atual do Jogo
function carregarCena(nomeCena) {
    if (nomeCena === "reiniciar") {
        inventario = [];
        inventarioTxt.innerText = "Vazio";
        carregarCena("inicio");
        return;
    }

    const cena = codexJogo[nomeCena];
    
    // Atualiza Ilustração
    illustration.innerText = cena.ilustracao;

    // Gerencia Ganho de Itens
    if (cena.item && !inventario.includes(cena.item)) {
        inventario.push(cena.item);
        inventarioTxt.innerText = inventario.join(", ");
    }

    // Executa Texto Animado e monta botões
    digitarTexto(cena.texto, () => {
        cena.escolhas.forEach(opcao => {
            const botao = document.createElement("button");
            botao.innerText = opcao.texto;
            botao.addEventListener("click", () => {
                // Adiciona item de escolha específico, se houver
                if(opcao.item && !inventario.includes(opcao.item)) {
                    inventario.push(opcao.item);
                    inventarioTxt.innerText = inventario.join(", ");
                }
                carregarCena(opcao.proximo);
            });
            choicesContainer.appendChild(botao);
        });
    });
}

// Inicializa o Jogo
carregarCena("inicio");
