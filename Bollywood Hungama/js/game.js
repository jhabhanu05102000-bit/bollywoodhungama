import { HANGMAN_STAGES, INITIAL_STATE } from './constants.js';

export class Game {
    constructor() {
        this.state = {...INITIAL_STATE};
    }

    init(player1, player2, movie) {
        this.state = {
            ...INITIAL_STATE,
            player1: player1 || 'Player 1',
            player2: player2 || 'Player 2',
            currentMovie: movie.toUpperCase()
        };

        // Find all alphabetic characters and their positions
        const alphaPositions = [];
        for (let i = 0; i < this.state.currentMovie.length; i++) {
            const char = this.state.currentMovie[i];
            if (/[A-Z]/.test(char)) {
                alphaPositions.push({ index: i, char });
            }
        }
        
        // Select a random position and letter to reveal as hint
        if (alphaPositions.length > 0) {
            const hint = alphaPositions[Math.floor(Math.random() * alphaPositions.length)];
            this.state.hintLetter = hint.char;
            this.state.hintPosition = hint.index;
        } else {
            this.state.hintLetter = '';
            this.state.hintPosition = -1;
        }
        
        // Initialize display word
        this.state.displayWord = [];
        for (let i = 0; i < this.state.currentMovie.length; i++) {
            const char = this.state.currentMovie[i];
            if (/[A-Z]/.test(char)) {
                if (i === this.state.hintPosition) {
                    this.state.displayWord.push(char);
                    this.state.guessedLetters.add(char);
                } else {
                    this.state.displayWord.push('_');
                }
            } else {
                this.state.displayWord.push(char);
            }
        }
    }

    guessLetter(letter) {
        if (this.state.gameOver || this.state.guessedLetters.has(letter)) {
            return false;
        }
        
        this.state.guessedLetters.add(letter);
        let correctGuess = false;

        if (this.state.currentMovie.includes(letter)) {
            // Correct guess
            correctGuess = true;
            
            // Reveal all instances of this letter
            for (let i = 0; i < this.state.currentMovie.length; i++) {
                if (this.state.currentMovie[i] === letter) {
                    this.state.displayWord[i] = letter;
                }
            }
            
            // Check if game is won
            if (!this.state.displayWord.includes('_')) {
                this.state.gameOver = true;
                this.state.won = true;
            }
        } else {
            // Incorrect guess
            correctGuess = false;
            
            // Remove a letter from BOLLYWOOD
            if (this.state.remainingLetters.length > 0) {
                this.state.remainingLetters.shift();
            }
            
            // Check if game is lost
            if (this.state.remainingLetters.length === 0) {
                this.state.gameOver = true;
                this.state.won = false;
            }
        }
        
        return correctGuess;
    }

    getState() {
        return this.state;
    }

    isGameOver() {
        return this.state.gameOver;
    }

    hasWon() {
        return this.state.won;
    }

    getHint() {
        return {
            letter: this.state.hintLetter,
            position: this.state.hintPosition
        };
    }

    reset() {
        this.state = {...INITIAL_STATE};
    }
}