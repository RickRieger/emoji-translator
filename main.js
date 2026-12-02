// Translate as you type (stretch goal 1), so there's no submit button.
// Everything happens in translateInput(), which runs whenever the text
// or the chosen option changes.

const inputElement = document.querySelector('#translator-input');
const resultsElement = document.querySelector('#results');
const radioButtons = document.querySelectorAll('[type="radio"]');

inputElement.addEventListener('input', translateInput);

// Picking a different option re-translates what's already typed
for (const radio of radioButtons) {
  radio.addEventListener('change', translateInput);
}

// ----- Help text (stretch goal 2) -----

const helpButton = document.querySelector('#anchor-tag');
const descriptions = document.querySelector('#descriptions');

// classList.toggle adds the class if it's missing and removes it if it's there
helpButton.addEventListener('click', function () {
  const nowHidden = descriptions.classList.toggle('hidden');
  helpButton.textContent = nowHidden ? 'Show descriptions' : 'Hide descriptions';
  helpButton.setAttribute('aria-expanded', String(!nowHidden));
});

// ----- Translating -----

// The value of whichever radio button is checked: 'encode', 'translate', ...
function getChosenOption() {
  for (const button of radioButtons) {
    if (button.checked) {
      return button.value;
    }
  }
  return '';
}

const randomNote = document.querySelector('#random-note');

function translateInput() {
  const text = inputElement.value;
  let option = getChosenOption();
  randomNote.textContent = '';

  // Nothing typed: show nothing (search('') would match every emoji)
  if (text.trim() === '') {
    resultsElement.innerHTML = '&nbsp;';
    return;
  }

  // Random picks one of the other four, and says which
  if (option === 'random') {
    option = randomElement(['encode', 'translate', 'madlib', 'search']);
    randomNote.textContent = `Random picked: ${option}`;
  }

  if (option === 'encode') {
    resultsElement.innerText = encode(text);
  } else if (option === 'translate') {
    resultsElement.innerText = translate(text);
  } else if (option === 'madlib') {
    resultsElement.innerText = madlib(text);
  } else if (option === 'search') {
    showSearchResults(search(text));
  }
}

// search() returns emoji objects, not text: show each symbol in its own <p>
function showSearchResults(matches) {
  resultsElement.innerHTML = ''; // clear the last results before adding new ones

  if (matches.length === 0) {
    const message = document.createElement('p');
    message.innerText = 'no emoji found';
    resultsElement.appendChild(message);
    return;
  }

  for (const emoji of matches) {
    const symbol = document.createElement('p');
    symbol.innerText = emoji.symbol;
    resultsElement.appendChild(symbol);
  }
}
