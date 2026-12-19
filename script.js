// ==========================================================
// The only JavaScript in this portfolio:
// makes the "Copy" buttons on the Contact page work.
// ==========================================================

// 1. find every button that has a data-copy attribute
const buttons = document.querySelectorAll("[data-copy]");

// 2. for each button, do something when it is clicked
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const text = button.getAttribute("data-copy");   // the text to copy

    navigator.clipboard.writeText(text);              // copy it

    button.textContent = "Copied";                    // show feedback
    setTimeout(function () {
      button.textContent = "Copy";                    // change back after 1.5 seconds
    }, 1500);
  });
});
