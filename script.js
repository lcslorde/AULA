document.getElementById('inspireBtn').addEventListener('click', function() {
    const inspirationMessages = [
        "A vida começa onde termina a zona de conforto.",
        "O maior luxo é viver com saúde e alegria.",
        "Respire fundo e sinta a beleza ao seu redor.",
        "Em cada momento, a vida te convida a ser o melhor de si.",
        "Tudo na natureza segue um ritmo. Encontre o seu."
    ];
    
    // Seleciona uma mensagem aleatória
    const randomMessage = inspirationMessages[Math.floor(Math.random() * inspirationMessages.length)];

    // Exibe a mensagem de inspiração
    const inspirationElement = document.getElementById('inspiration');
    inspirationElement.textContent = randomMessage;
    inspirationElement.style.display = 'block'; // Torna visível
});
