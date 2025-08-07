import { Game } from './game.js';
import { HANGMAN_STAGES, ELEMENTS } from './constants.js';

export class UI {
    constructor() {
        this.game = new Game();
        this.cacheDOM();
        this.bindEvents();
    }

    cacheDOM() {
        this.dom = {};
        for (const [key, value] of Object.entries(ELEMENTS)) {
            this.dom[key] = document.getElementById(value);
        }
        this.letterButtons = document.querySelectorAll('.letter-btn');
    }

    bindEvents() {
        this.dom.START_BTN.addEventListener('click', () => this.startGame());
        this.dom.NEW_GAME_BTN.addEventListener('click', () => this.newGame());
        this.dom.GIVE_UP_BTN.addEventListener('click', () => this.giveUp());
        this.dom.PLAY_AGAIN_BTN.addEventListener('click', () => this.playAgain());
        
        // Keyboard letter buttons
        this.letterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.guessLetter(btn.dataset.letter);
            });
        });
        
        // Physical keyboard input
        document.addEventListener('keydown', (e) => {
            if (!this.dom.GAME_SCREEN.classList.contains('active')) return;
            
            const key = e.key.toUpperCase();
            if (/^[A-Z]$/.test(key)) {
                const letterBtn = document.querySelector(`.letter-btn[data-letter="${key}"]`);
                if (letterBtn && !letterBtn.disabled) {
                    letterBtn.classList.add('active');
                    this.guessLetter(key);
                    
                    setTimeout(() => {
                        letterBtn.classList.remove('active');
                    }, 100);
                }
            }
        });
    }

    startGame() {
        const player1 = this.dom.PLAYER1_NAME.value.trim();
        const player2 = this.dom.PLAYER2_NAME.value.trim();
        const movie = this.dom.MOVIE_INPUT.value.trim();
        
        if (this.validateInput(player1, player2, movie)) {
            this.game.init(player1, player2, movie);
            this.showScreen(ELEMENTS.GAME_SCREEN);
            
            // Set hint message
            const hint = this.game.getHint();
            if (hint.letter) {
                this.dom.HINT.textContent = `Hint: The letter '${hint.letter}' is in the movie!`;
                this.dom.HINT.className = 'message warning';
            } else {
                this.dom.HINT.textContent = 'No hint available (movie contains no letters)';
                this.dom.HINT.className = 'message error';
            }
            
            this.updateDisplay();
        }
    }

    validateInput(player1, player2, movie) {
        if (!movie) {
            this.showMessage('Please enter a movie name!', 'error');
            return false;
        }
        
        // Check if movie contains at least 3 letters
        const letterCount = movie.split('').filter(c => /[A-Za-z]/.test(c)).length;
        if (letterCount < 3) {
            this.showMessage('Movie name must contain at least 3 letters!', 'error');
            return false;
        }
        
        return true;
    }

    guessLetter(letter) {
        const correct = this.game.guessLetter(letter);
        const letterBtn = document.querySelector(`.letter-btn[data-letter="${letter}"]`);
        
        if (correct) {
            letterBtn.classList.add('correct');
            this.showMessage(`Correct! '${letter}' is in the movie!`, 'success');
        } else {
            letterBtn.classList.add('incorrect');
            this.showMessage(`Sorry! '${letter}' is not in the movie.`, 'error');
            
            const state = this.game.getState();
            if (state.remainingLetters.length < 9) {
                const lostLetter = 'BOLLYWOOD'[9 - state.remainingLetters.length - 1];
                this.showMessage(`You lost '${lostLetter}' from BOLLYWOOD!`, 'warning');
            }
        }
        
        this.updateDisplay();
        
        if (this.game.isGameOver()) {
            this.gameOver(this.game.hasWon());
        }
    }

    updateDisplay() {
        const state = this.game.getState();
        
        // Update movie display
        this.dom.MOVIE_DISPLAY.textContent = state.displayWord.join(' ');
        
        // Update remaining letters
        this.dom.REMAINING_LETTERS.textContent = state.remainingLetters.join('');
        
        // Update guessed count
        this.dom.GUESSED_COUNT.textContent = state.guessedLetters.size;
        
        // Update hangman display
        const wrongGuesses = Array.from(state.guessedLetters).filter(
            letter => !state.currentMovie.includes(letter)
        ).length;
        const stage = Math.min(wrongGuesses, HANGMAN_STAGES.length - 1);
        this.dom.HANGMAN_DISPLAY.textContent = HANGMAN_STAGES[stage];
        
        // Update guessed letters
        this.dom.GUESSED_LETTERS.textContent = `Guessed letters: ${Array.from(state.guessedLetters).sort().join(', ')}`;
        
        // Update current player
        this.dom.CURRENT_PLAYER.textContent = state.player2;
    }

    gameOver(won) {
        if (won) {
            this.dom.GAMEOVER_TITLE.textContent = '🎉 Congratulations! 🎉';
            this.dom.GAMEOVER_MESSAGE.textContent = `${this.game.getState().player2} guessed the movie!`;
            this.dom.GAMEOVER_MESSAGE.className = 'message success';
        } else {
            this.dom.GAMEOVER_TITLE.textContent = '💀 Game Over! 💀';
            this.dom.GAMEOVER_MESSAGE.textContent = `${this.game.getState().player2} couldn't guess the movie.`;
            this.dom.GAMEOVER_MESSAGE.className = 'message error';
        }
        
        this.dom.FINAL_MOVIE.textContent = this.game.getState().currentMovie;
        this.showScreen(ELEMENTS.GAMEOVER_SCREEN);
    }

    newGame() {
        this.showScreen(ELEMENTS.SETUP_SCREEN);
    }

    giveUp() {
        this.gameOver(false);
    }

    playAgain() {
        this.game.reset();
        this.showScreen(ELEMENTS.SETUP_SCREEN);
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        this.dom[screenId].classList.add('active');
    }

    showMessage(msg, type) {
        this.dom.MESSAGE.textContent = msg;
        this.dom.MESSAGE.className = 'message';
        
        switch (type) {
            case 'success':
                this.dom.MESSAGE.classList.add('success');
                break;
            case 'warning':
                this.dom.MESSAGE.classList.add('warning');
                break;
            case 'error':
                this.dom.MESSAGE.classList.add('error');
                break;
        }
    }
}

// Initialize the UI when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new UI();
});