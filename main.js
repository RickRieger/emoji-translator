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

const anchorTag = document.querySelector('#anchor-tag');
const unorderedList = document.querySelector('ul');

anchorTag.addEventListener('click', function () {
  if (unorderedList.className === 'dissapear') {
    unorderedList.className = 'noClass';
  } else if (unorderedList.className === 'noClass') {
    unorderedList.className = 'dissapear';
  }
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

function translateInput() {
  const text = inputElement.value;
  let option = getChosenOption();

  // Random picks one of the other four
  if (option === 'random') {
    option = randomElement(['encode', 'translate', 'madlib', 'search']);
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
