# Typing Game ⌨️

A lightweight, real-time typing speed test built entirely with Vanilla JavaScript, HTML, and CSS. This project demonstrates core frontend concepts including DOM manipulation, real-time event listening, and state management without the use of external frameworks.

## 🚀 Features

* **Real-Time WPM Tracking:** Calculates Words Per Minute dynamically as the user types, using standard typing test metrics (5 characters = 1 word).
* **Dynamic Error Detection:** Instantly alerts the user of typos by changing the input field's background color.
* **Session High Score:** Tracks and updates the "Best Record" WPM across multiple games within the same session.
* **Instant Reset:** "New Game" functionality clears the board, fetches a random new quote, and auto-focuses the input for immediate play.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure.
* **CSS3:** Clean UI with dynamic state styling (Win state, Error state).
* **Vanilla JavaScript (ES6+):** * `input` and `click` Event Listeners.
  * `Date().getTime()` for millisecond-precision time tracking.
  * String comparison (`.startsWith()`, `===`) for logic evaluation.

## 🧠 Technical Highlights
* **Preventing Infinity Errors:** Includes conditional logic to wait until at least one full word is typed before calculating WPM to prevent division-by-zero or infinity output.
* **Race Condition Management:** Calculates the final score *before* triggering the win state to ensure the High Score tracker always captures the absolute final keystroke.

## 🏃‍♂️ How to Run
No build tools or installations required. Simply download the repository and open `index.html` in any modern web browser.