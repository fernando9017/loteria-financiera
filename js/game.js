// 🎴 LOTERÍA FINANCIERA - Game Logic

class LoteriaGame {
    constructor() {
        this.deck = [...CARTAS];
        this.calledCards = [];
        this.playerBoard = [];
        this.markedCards = new Set();
        this.isPlaying = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.generateNewBoard();
        this.updateUI();
    }
    
    bindEvents() {
        document.getElementById('gritoBtn').addEventListener('click', () => this.callNextCard());
        document.getElementById('newBoardBtn').addEventListener('click', () => this.newGame());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.newGame());
        
        // Swipe support for mobile
        let startX;
        const cardDisplay = document.getElementById('cardDisplay');
        
        cardDisplay.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        cardDisplay.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
                this.callNextCard();
            }
        });
        
        // Click on card also advances
        cardDisplay.addEventListener('click', () => this.callNextCard());
    }
    
    shuffleDeck() {
        this.deck = [...CARTAS];
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }
    
    generateNewBoard() {
        this.shuffleDeck();
        this.playerBoard = this.deck.slice(0, 16);
        this.calledCards = [];
        this.markedCards = new Set();
        this.renderBoard();
    }
    
    renderBoard() {
        const boardEl = document.getElementById('miniBoard');
        boardEl.innerHTML = '';
        
        this.playerBoard.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'board-card';
            cardEl.dataset.id = card.id;
            cardEl.innerHTML = `
                <span class="board-emoji">${card.emoji}</span>
                <span class="board-name">${card.nombre.replace('EL ', '').replace('LA ', '')}</span>
            `;
            cardEl.addEventListener('click', () => this.toggleMark(card.id, cardEl));
            boardEl.appendChild(cardEl);
        });
    }
    
    toggleMark(cardId, element) {
        // Only allow marking if card has been called
        if (!this.calledCards.find(c => c.id === cardId)) {
            this.showToast('¡Esa carta no ha salido! 🃏');
            element.classList.add('shake');
            setTimeout(() => element.classList.remove('shake'), 500);
            return;
        }
        
        if (this.markedCards.has(cardId)) {
            this.markedCards.delete(cardId);
            element.classList.remove('marked');
        } else {
            this.markedCards.add(cardId);
            element.classList.add('marked');
            this.playSound('mark');
        }
        
        document.getElementById('markedCount').textContent = this.markedCards.size;
        
        // Check win condition
        if (this.markedCards.size === 16) {
            this.showWin();
        }
    }
    
    callNextCard() {
        if (this.calledCards.length >= CARTAS.length) {
            this.showToast('¡Se acabaron las cartas! 🎴');
            return;
        }
        
        // Find next card that hasn't been called
        const remainingCards = this.deck.filter(c => !this.calledCards.find(cc => cc.id === c.id));
        if (remainingCards.length === 0) return;
        
        const card = remainingCards[Math.floor(Math.random() * remainingCards.length)];
        this.calledCards.push(card);
        
        this.animateCard(card);
        this.updateHistory();
        this.highlightBoardCard(card.id);
        this.playSound('call');
    }
    
    animateCard(card) {
        const cardEl = document.getElementById('currentCard');
        cardEl.classList.add('flip');
        
        setTimeout(() => {
            document.getElementById('cardNumber').textContent = card.id;
            document.getElementById('cardEmoji').textContent = card.emoji;
            document.getElementById('cardTitle').textContent = card.nombre;
            document.getElementById('cardPhrase').textContent = card.frase;
            
            cardEl.classList.remove('flip');
            cardEl.classList.add('show');
            
            setTimeout(() => cardEl.classList.remove('show'), 300);
        }, 150);
    }
    
    highlightBoardCard(cardId) {
        const boardCards = document.querySelectorAll('.board-card');
        boardCards.forEach(card => {
            if (parseInt(card.dataset.id) === cardId) {
                card.classList.add('available');
            }
        });
    }
    
    updateHistory() {
        const historyEl = document.getElementById('history');
        historyEl.innerHTML = '';
        
        // Show last 10 cards in reverse order
        const recent = this.calledCards.slice(-10).reverse();
        recent.forEach((card, index) => {
            const el = document.createElement('div');
            el.className = 'history-card' + (index === 0 ? ' latest' : '');
            el.innerHTML = `<span>${card.emoji}</span>`;
            el.title = card.nombre;
            historyEl.appendChild(el);
        });
    }
    
    showWin() {
        document.getElementById('winModal').classList.add('show');
        this.playSound('win');
        this.confetti();
    }
    
    newGame() {
        document.getElementById('winModal').classList.remove('show');
        this.shuffleDeck();
        this.generateNewBoard();
        this.updateUI();
        
        // Reset main card
        document.getElementById('cardNumber').textContent = '0';
        document.getElementById('cardEmoji').textContent = '🎴';
        document.getElementById('cardTitle').textContent = '¡Toca para jugar!';
        document.getElementById('cardPhrase').textContent = 'La suerte satisface a quien la persigue';
        
        // Clear history
        document.getElementById('history').innerHTML = '';
        document.getElementById('markedCount').textContent = '0';
    }
    
    updateUI() {
        document.getElementById('markedCount').textContent = this.markedCards.size;
    }
    
    showToast(message) {
        // Simple toast notification
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
    
    playSound(type) {
        // Vibrate on mobile if supported
        if ('vibrate' in navigator) {
            switch(type) {
                case 'call': navigator.vibrate(50); break;
                case 'mark': navigator.vibrate([30, 30, 30]); break;
                case 'win': navigator.vibrate([100, 50, 100, 50, 200]); break;
            }
        }
    }
    
    confetti() {
        // Simple confetti effect
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181'][Math.floor(Math.random() * 5)];
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.game = new LoteriaGame();
});
