# Emoji Translator

### 🔗 Live site: **[rickrieger.github.io/emoji-translator](https://rickrieger.github.io/emoji-translator/)**

A text-to-emoji translator from the **Code Immersives** bootcamp in New York City (**March 2021**). It was forked from the instructor's repo. Type in the box, pick one of five options, and the emoji version appears below as you type. The instructor wrote the translation functions (`encode.js`, `translate.js`, `madlib.js`, `search.js` and the emoji list). My job was [`main.js`](main.js): reading the input and the radio buttons, calling the right function, and showing the result. The instructor's original instructions are kept under [Original assignment](#original-assignment-from-the-instructor) below.

| Option | Try typing | You get |
| --- | --- | --- |
| **Encode** | `aaaa` | 👽👽👽👽: one emoji per letter |
| **Translate** | `I heart phone` | I 💜 📱: words that are emoji names become the emoji |
| **Madlib** | `face food` | a random face and a random food |
| **Search** | `corn` | 🦄 🍿: every emoji whose name contains the text |
| **Random** | anything | one of the four above, and it says which |

## What it practices

**Reading form inputs.** A text box's current contents are in its `.value`. For a group of radio buttons, only one has `.checked === true`, and its `.value` says which option it is:

```js
function getChosenOption() {
  for (const button of radioButtons) {
    if (button.checked) {
      return button.value;   // 'encode', 'translate', 'madlib', 'search' or 'random'
    }
  }
}
```

**Choosing the right event.** The assignment started with a Submit button. I did the first stretch goal instead: the `input` event fires on **every keystroke**, so the result updates as you type and the button isn't needed. The `change` event on the radio buttons re-translates when you pick a different option.

**Text vs. elements.** Encode, Translate and Madlib return a string, which goes straight into `.innerText`. Search returns an **array of emoji objects**, so each symbol gets its own new `<p>` element. That's why the old results have to be cleared first, as the first fix below shows.

**Showing and hiding.** The second stretch goal is a help list that starts hidden. A `.hidden` class sets `display: none`, and the button flips it on and off with `classList.toggle('hidden')`.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My "finished" commit did all five options and both stretch goals: translating as you type, and the help toggle. I also fixed a typo in the instructor's README ("serach"), and that 2021 fix is kept below. Translating on every keystroke exposed two bugs, though.

**1. Search results piled up as you typed**

*Why:* search adds a `<p>` for each match but never removed the old ones. Since it now ran on every keystroke, typing `corn` showed **29** emojis: the matches for `c`, `co`, `cor` and `corn` all stacked up, instead of just 🦄 🍿. The instructions do say to clear the results first ("hint: use `.innerHTML`"). Now it does.

```js
resultsElement.innerHTML = ''; // clear the last results before adding new ones
```

**2. Picking a different option didn't update the result**

*Why:* the translation ran only when the **text** changed. Typing `alien` with Encode chosen and then clicking Translate still showed the encoded letters until you typed again. Each radio button now also listens for `change`.

**3. Tidied `main.js`**

*Why:* the Random option repeated the entire encode / translate / madlib / search block a second time, about 40 lines. Now Random just picks one of the four option names, and the same code runs it:

```js
if (option === 'random') {
  option = randomElement(['encode', 'translate', 'madlib', 'search']);
}
```

The search display became one `showSearchResults()` function. `newChildElement` was used without `let` or `const`, which made it a global variable, so that's fixed too. I removed the commented-out submit button code. To check nothing changed, I typed the same words in all five modes with the old and new code, using the same **seeded** random numbers: 1,740 results in all, every one identical.

**4. The help section, empty input, and Random**

*Why:* four smaller fixes.

- **The help list was unfinished.** Two of the five descriptions just said "Madlib" and "search", and "translate returns the text entered" was wrong. Each now explains what the option does, with an example.
- **The help toggle was a link to `#`.** It's now a real `<button>` that says Show or Hide and tells screen readers whether the list is open. It uses `classList.toggle` with a correctly spelled `.hidden` class (it was `dissapear`).
- **Clearing the box didn't clear the result.** The old result stayed on screen, and in Search mode it showed all **83** emojis, because every name contains the empty string. An empty box now shows nothing.
- **Random didn't say what it did.** It now shows which option it picked, so a surprising result makes sense.

The text box also got a label, the page got a heading and readable spacing, and long results wrap on a phone. I checked at 375px wide: no sideways scroll.

**5. Updated the live site and added this README**

*Why:* the page was already on GitHub Pages, so the live site now shows these changes. The script and stylesheet links have a version tag (`?v=2026-12-02`), so returning visitors don't get the old `main.js` from their browser's cache.

---

## Original assignment (from the instructor)

### Emoji Translator

> In this project, we'll work with HTML `input` elements in the form of text inputs and radio check buttons. In our finished application, the user will type something into the input box, select one of the options from the radio buttons, then click 'submit'. Depending on the selected radio button, some kind of result will be calculated and displayed back to the user underneath.

## A Walkthrough

#### The Basic Structure

* The first step is to query the submit button on our page. You can use its ID for this.
* Add an event listener function to it. You could do this as an anonymous inline function or a named function. But the important thing is: **every code we write for this app will go in this function!** That's because we only have one time we have to DO something in our app, and that's when the user hits that submit button. Then we wait for them to press it again. That's it!

#### Our First Feature

Let's start with `encode`.

* First, we need to query our input box. Check it out in the HTML--it's the one with the id `translator-input`.
* Once we've queried that element, grab its `.value` property containing the input's contents and store it in a variable.
* There's an `h1` in our html with the id `results`--this is where we'll put our output to our user. Query that element and save it to a variable.
* Now set its `.innerText` to the result of passing the input to `encode`. **Note: this function is available to you globally because it's sourced in _first_ in your html file. Check it out at the bottom of the file; we have a LOT of script tags here!**
* Test it out. Try typing something into the input box and hitting submit. You should see an emoji for every letter you typed in!

#### Radio Buttons

If you're not familiar with the term, "radio buttons" are mutually exclusive buttons. In this case, there's one for every feature of our app. Let's use them to let the user select which feature to use!

To determine which radio button is pressed, we need to select ALL the radio buttons
in the group, and loop through them. If a radio button is checked, its `.checked`
property will be equal to `true`. (hint: use `querySelectorAll` and a `for` loop).

Once you've determined which radio button was checked, you can determine its "value" with the `.value` property! In the case of the "Encode" radio button,
this will be `"encode"`. You can view the values of the other radio buttons in
the HTML.

With this radio button value, you should know which operation you 'translation'
function you should apply to the user's input text. If the value is `"encode"`,
run the `encode()` function (defined in `encode.js`), if the value is`"madlib"`,
run the `madlib()` function (defined in `madlib.js`), etc.

This should work for `encode`, `translate`, and `madlib`. We'll be writing some extra special functionality for `search` and `random` though.

To test that your functions are working, here are a few examples you can use:

```
┌──────────────┬───────────┬───────────────────
│ RADIO BUTTON │ INPUT     │ EXPECTED OUTPUT
├──────────────┼───────────┼───────────────────
│ encode       │ aaaa      │ 👽👽👽👽
│ madlib       │ face food │ (random face emoji) (random food emoji)
│ translate    │ alien     │ 👽

```

#### Search

The search feature is going to work a bit differently from the previous three
translation methods.

Instead of the `search()` function returning us our output ready to be displayed,
`search()` instead returns an array of objects that each contain an emoji that
matches our search criteria. Before going any further, use `console.log` to examine what this array and the objects within look like specifically.

Instead of simply setting the `.innerText` of our `<h1 id="results">` to this array
of objects. We'll instead do the following:

1. Clear the current content of our `<h1 id="results">` output (hint: use `.innerHTML`)
1. Loop through each object in the array returned by the `search()` function. For each emoji object in the array:
  1. Get the actual emoji (look at the `.symbol` attribute of each object)
  1. Create a new DOM element (lets do a `<p>` tag), and set the element's `.innerText` to be the emoji
  1. Append this new `<p>` element as a child of our `<h1 id="results">` 

Finally, if `search()` returns an empty array, display text indicating that no
emojis were found instead of doing the above steps.


For search, we'll want to print every single emoji that matches the search criteria.

Test out your search feature with something like `corn`, which should give you unicorn and popcorn emojis. Or try the letter y, which should give you 8 emojis.

#### Random

Finally, the random feature! The random feature should select a random other
translation (either encode, madlib, translate, or search) and execute that
functionality!

To do this, remember that `Math.random()` will return a number between 0 and 1. You can adapt this to create a random integer generator (as seen in the dice rolling assignment).

From here, generate a random integer with a range equivalent to the number of translations you want to select from (four). One way forward from here would be to add code such that if the random integer equals 0, pick encode; if 1, pick translate, etc.

#### Stretch Goals

* Change the event listener so that it fires when they type something. You'll want to add it as an event listener on the input box, not the button. But what event? That's up to you to figure out! If you get this one done, you can get rid of the submit button, since it's totally unneeded!
* Let's add some help text for the user to explain these five fabulous functions. But with the twist of only showing the help text when they want it, hiding it otherwise. We'll make a collapsible html element with a toggle to show or hide it.
    * You'll need a class for this that will make an element invisible, giving it the rule to make `display` be `none`. This will take it right off the DOM, so things will move up to take its place when it's no longer there, and move down to accommodate its space whenever we remove that rule.
    * Now make a `ul` somewhere near the top of our page. Inside the `ul`, make an `li` for each of our functions, explaining what it does. Give the `ul` the class we just defined, and it should disappear, moving everything else up.
    * Above that `ul`, make an `a` tag that links nowhere (you could style it differently, maybe as a `button` tag even, but an `a` tag makes it clear it's clickable). Give it an `id` of your choosing.
    * What we're going to do is make it so that when they click that `a`, the `ul` loses that class. That way, it will show the help section. If they click it again, it will gain that class again, making it disappear once more. Let's jump over to our `main.js` and make it happen!
    * Add an event listener function that happens when the `a` tag is clicked.
    * In that function, query your `ul` and save it as a variable.
    * Now check if it has your hide-the-element class from your CSS using the `className` property (you'll have to do a bit of research on this one!). If it does, take it away. If it doesn't, add it.
    * And you're done!
