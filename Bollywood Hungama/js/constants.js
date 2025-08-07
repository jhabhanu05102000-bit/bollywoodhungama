// Hangman stages
export const HANGMAN_STAGES = [
    `
      +---+
      |   |
          |
          |
          |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
          |
          |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
      |   |
          |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
     /|   |
          |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
     /|\\  |
          |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
     /|\\  |
     /    |
          |
    =========
    `,
    `
      +---+
      |   |
      O   |
     /|\\  |
     / \\  |
          |
    =========
    `
];

// DOM elements
export const ELEMENTS = {
    SETUP_SCREEN: 'setup-screen',
    GAME_SCREEN: 'game-screen',
    GAMEOVER_SCREEN: 'gameover-screen',
    PLAYER1_NAME: 'player1-name',
    PLAYER2_NAME: 'player2-name',
    MOVIE_INPUT: 'movie-input',
    START_BTN: 'start-btn',
    NEW_GAME_BTN: 'new-game-btn',
    GIVE_UP_BTN: 'give-up-btn',
    PLAY_AGAIN_BTN: 'play-again-btn',
    CURRENT_PLAYER: 'current-player',
    REMAINING_LETTERS: 'remaining-letters',
    GUESSED_COUNT: 'guessed-count',
    HANGMAN_DISPLAY: 'hangman-display',
    MOVIE_DISPLAY: 'movie-display',
    HINT: 'hint',
    MESSAGE: 'message',
    GUESSED_LETTERS: 'guessed-letters',
    GAMEOVER_TITLE: 'gameover-title',
    GAMEOVER_MESSAGE: 'gameover-message',
    FINAL_MOVIE: 'final-movie'
};

// Initial game state
export const INITIAL_STATE = {
    player1: '',
    player2: '',
    currentMovie: '',
    guessedLetters: new Set(),
    remainingLetters: ['B', 'O', 'L', 'L', 'Y', 'W', 'O', 'O', 'D'],
    displayWord: [],
    hintLetter: '',
    hintPosition: -1,
    gameOver: false,
    won: false
};