const words = ['яблоко', 'банан', 'груша'];

const wordContainer = document.querySelector('.word');
const correctCountSpan = document.querySelector('.correct-count');
const wrongCountSpan = document.querySelector('.wrong-count');
const wordMistakesSpan = document.querySelector('.word-mistakes');

let currentWord = '';
let currentLetterIndex = 0;
let mistakesInCurrentWord = 0;
let correctWordsCount = 0;
let wrongWordsCount = 0;

function getRandomWord() {
    const index = Math.floor(Math.random() * words.length);
    return words[index];
}

function displayWord(word) {
    wordContainer.innerHTML = '';
    for (let i = 0; i < word.length; i++) {
        const span = document.createElement('span');
        span.textContent = word[i];
        span.dataset.index = i;
        span.style.color = '';
        wordContainer.appendChild(span);
    }
}

function init() {
    currentWord = getRandomWord();
    currentLetterIndex = 0;
    mistakesInCurrentWord = 0;
    displayWord(currentWord);
}

document.addEventListener('keydown', (e) => {
    if (currentLetterIndex >= currentWord.length) return;

    const pressedKey = e.key;

    const currentSpan = wordContainer.children[currentLetterIndex];
    const expectedChar = currentSpan.textContent;

    if (pressedKey === expectedChar) {
        currentSpan.style.color = 'green';
        currentLetterIndex++;
        if (currentLetterIndex === currentWord.length) {
            correctWordsCount++;
            correctCountSpan.textContent = correctWordsCount;

            for (let span of wordContainer.children) {
                span.style.color = 'green';
            }

            setTimeout(init, 1000);
        }
    } else {
        mistakesInCurrentWord++;
        wordMistakesSpan.textContent = mistakesInCurrentWord;

        currentSpan.style.color = 'red';

        wrongWordsCount++;
        wrongCountSpan.textContent = wrongWordsCount;

    }
});

init();