// Vocabulary Data
const initialVocab = [
    { id: 1, chinese: '1', spanish: 'uno' },
    { id: 2, chinese: '2', spanish: 'dos' },
    { id: 3, chinese: '3', spanish: 'tres' },
    { id: 4, chinese: '4', spanish: 'cuatro' },
    { id: 5, chinese: '5', spanish: 'cinco' },
    { id: 6, chinese: '6', spanish: 'seis' },
    { id: 7, chinese: '7', spanish: 'siete' },
    { id: 8, chinese: '8', spanish: 'ocho' },
    { id: 9, chinese: '9', spanish: 'nueve' },
    { id: 10, chinese: '10', spanish: 'diez' },
];

// State
let cards = [...initialVocab];

// DOM Elements
const gridElement = document.getElementById('card-grid');
const btnShuffle = document.getElementById('btn-shuffle');
const btnReset = document.getElementById('btn-reset');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCards();
    attachEventListeners();
});

// Render the grid of cards
function renderCards() {
    gridElement.innerHTML = ''; // Clear existing
    
    cards.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card group perspective-1000 w-full cursor-pointer select-none';
        cardElement.onclick = () => toggleCard(cardElement);
        
        // HTML Structure for the card
        cardElement.innerHTML = `
            <div class="card-inner">
                <!-- Front Side (Chinese) -->
                <div class="card-face card-front">
                    <div class="text-center p-4">
                        <span class="text-6xl font-bold block mb-4">${card.chinese}</span>
                        <span class="text-sm text-slate-400 uppercase tracking-widest font-semibold">点击查看西语</span>
                    </div>
                </div>

                <!-- Back Side (Spanish) -->
                <div class="card-face card-back">
                    <div class="text-center p-4">
                        <span class="text-4xl md:text-5xl font-bold block mb-4 break-words leading-tight">${card.spanish}</span>
                        <span class="text-sm text-indigo-200 uppercase tracking-widest font-semibold">点击翻回</span>
                    </div>
                </div>
            </div>
        `;
        
        gridElement.appendChild(cardElement);
    });
}

// Flip a single card
function toggleCard(element) {
    element.classList.toggle('flipped');
}

// Shuffle Logic (Fisher-Yates)
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    // Re-render and ensure all are facing front
    renderCards();
}

// Reset Logic
function resetCards() {
    const allCards = document.querySelectorAll('.card');
    allCards.forEach(card => {
        card.classList.remove('flipped');
    });
}

// Event Listeners
function attachEventListeners() {
    btnShuffle.addEventListener('click', () => {
        // Optional: slight delay to visually see the reset if they were flipped
        resetCards();
        setTimeout(shuffleCards, 150);
    });

    btnReset.addEventListener('click', resetCards);
}