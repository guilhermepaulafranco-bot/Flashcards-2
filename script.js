const flashcardsData = [
    {
        id: 1,
        category: "fisica",
        title: "Lei da Gravitação Universal",
        subject: "Física",
        image: "https://picsum.photos/id/1015/600/400",
        desc: "Por que a maçã caiu na cabeça de Newton?",
        content: `
            <p class="lesson-text">Isaac Newton formulou a Lei da Gravitação Universal em 1687. Ela afirma que todos os corpos atraem-se mutuamente com uma força proporcional ao produto de suas massas e inversamente proporcional ao quadrado da distância entre seus centros.</p>
            <p class="lesson-text"><strong>Fórmula:</strong> F = G × (m₁ × m₂) / d²</p>
            <div class="fun-fact">A Lua está em queda livre constante em direção à Terra, mas sua velocidade tangencial a mantém em órbita!</div>
        `
    },
    {
        id: 2,
        category: "quimica",
        title: "Reação de Neutralização",
        subject: "Química",
        image: "https://picsum.photos/id/201/600/400",
        desc: "Ácido + Base = Sal + Água",
        content: `
            <p class="lesson-text">Quando um ácido reage com uma base, ocorre uma reação de neutralização, produzindo sal e água. Exemplo clássico: HCl + NaOH → NaCl + H₂O</p>
            <p class="lesson-text">O pH do resultado fica próximo de 7 (neutro).</p>
            <div class="fun-fact">Essa reação libera calor (é exotérmica) e é fundamental na fabricação de sabões e medicamentos.</div>
        `
    },
    {
        id: 3,
        category: "curiosidade",
        title: "Por que o céu é azul?",
        subject: "Curiosidade",
        image: "https://picsum.photos/id/1018/600/400",
        desc: "Um fenômeno chamado Espalhamento Rayleigh",
        content: `
            <p class="lesson-text">A luz branca do Sol é composta por todas as cores. Quando entra na atmosfera, as ondas curtas (azul e violeta) se espalham mais facilmente pelas moléculas de ar do que as ondas longas (vermelho).</p>
            <p class="lesson-text">Nossos olhos são mais sensíveis ao azul, por isso vemos o céu azul durante o dia.</p>
            <div class="fun-fact">No pôr do sol, a luz viaja por mais atmosfera e o azul é espalhado completamente, deixando o vermelho e laranja dominarem.</div>
        `
    },
    {
        id: 4,
        category: "fisica",
        title: "Primeira Lei de Newton",
        subject: "Física",
        image: "https://picsum.photos/id/133/600/400",
        desc: "Inércia: o corpo tende a manter seu estado de movimento",
        content: `
            <p class="lesson-text">Todo corpo continua em seu estado de repouso ou movimento retilíneo uniforme, a menos que seja obrigado a mudar esse estado por forças aplicadas sobre ele.</p>
            <p class="lesson-text">Essa é a famosa Lei da Inércia.</p>
            <div class="fun-fact">É por isso que você é jogado para frente quando o carro freia bruscamente!</div>
        `
    },
    {
        id: 5,
        category: "quimica",
        title: "Tabela Periódica - Elemento Ouro",
        subject: "Química",
        image: "https://picsum.photos/id/251/600/400",
        desc: "Au - Número atômico 79",
        content: `
            <p class="lesson-text">O ouro é um metal de transição nobre, extremamente resistente à corrosão. É um excelente condutor de eletricidade e calor.</p>
            <p class="lesson-text">Seu símbolo Au vem do latim "Aurum".</p>
            <div class="fun-fact">Uma barra de ouro do tamanho de uma caixa de fósforos vale mais de R$ 15.000!</div>
        `
    },
    {
        id: 6,
        category: "curiosidade",
        title: "O Som no Espaço",
        subject: "Curiosidade",
        image: "https://picsum.photos/id/180/600/400",
        desc: "Não existe som no vácuo",
        content: `
            <p class="lesson-text">O som precisa de um meio (ar, água, etc.) para se propagar através de vibrações. No espaço, que é quase vácuo, não há moléculas para vibrar.</p>
            <div class="fun-fact">Por isso os filmes de ficção científica adicionam som às explosões — mas na vida real seria um silêncio total!</div>
        `
    }
];

function createCard(card) {
    const cardHTML = `
        <div class="flashcard" data-category="${card.category}" onclick="this.classList.toggle('flipped')">
            <div class="flashcard-inner">
                <!-- Frente -->
                <div class="flashcard-front">
                    <img src="${card.image}" alt="${card.title}" class="card-image">
                    <div class="card-content">
                        <span class="card-subject">${card.subject}</span>
                        <h3 class="card-title">${card.title}</h3>
                        <p class="card-desc">${card.desc}</p>
                        <small style="color: #888; margin-top: 1rem; display: block;">Clique para virar →</small>
                    </div>
                </div>
                
                <!-- Verso -->
                <div class="flashcard-back">
                    <div class="close-btn" onclick="event.stopImmediatePropagation(); this.closest('.flashcard').classList.remove('flipped')">×</div>
                    <div class="back-content">
                        <h3 class="back-title">${card.title}</h3>
                        ${card.content}
                    </div>
                </div>
            </div>
        </div>
    `;
    return cardHTML;
}

function renderCards(filteredCards) {
    const grid = document.getElementById('flashcards-grid');
    grid.innerHTML = '';
    
    filteredCards.forEach(card => {
        grid.innerHTML += createCard(card);
    });
}

function filterCategory(category) {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    if (category === 'all') {
        buttons[0].classList.add('active');
        renderCards(flashcardsData);
    } else {
        const activeBtn = Array.from(buttons).find(btn => 
            btn.getAttribute('onclick').includes(`'${category}'`)
        );
        if (activeBtn) activeBtn.classList.add('active');
        
        const filtered = flashcardsData.filter(card => card.category === category);
        renderCards(filtered);
    }
}

function addNewCard() {
    const title = prompt("Título do novo flashcard:");
    if (!title) return;
    
    const desc = prompt("Descrição curta:");
    const category = prompt("Categoria (fisica, quimica ou curiosidade):", "fisica");
    
    const newCard = {
        id: Date.now(),
        category: category,
        title: title,
        subject: category === "fisica" ? "Física" : category === "quimica" ? "Química" : "Curiosidade",
        image: `https://picsum.photos/id/${Math.floor(Math.random()*300)}/600/400`,
        desc: desc || "Aprenda algo novo!",
        content: `<p class="lesson-text">Conteúdo criado por você! Edite o script.js para adicionar mais detalhes.</p>`
    };
    
    flashcardsData.unshift(newCard);
    renderCards(flashcardsData);
    alert("Flashcard adicionado com sucesso!");
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    renderCards(flashcardsData);
    console.log("%c✅ FlashEdu carregado com sucesso!", "color: #007BFF; font-size: 16px; font-weight: bold");
});
