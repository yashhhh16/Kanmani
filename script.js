const noTexts = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
  "Plsss? :( You're breaking my heart"
];

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainPage = document.getElementById("mainPage");
const yayPage = document.getElementById("yayPage");
const popup = document.getElementById("popup");
const countDisplay = document.getElementById("count");

let noClickCount = 0;
let yesFontSize = 20;
let yesPadding = 15;

/* NO BUTTON CLICK */
noBtn.addEventListener("click", () => {

    if (noClickCount < noTexts.length - 1) {
        noClickCount++;
    }

    noBtn.textContent = noTexts[noClickCount];

    // Increase YES button size
    yesFontSize += 5;
    yesPadding += 5;

    yesBtn.style.fontSize = yesFontSize + "px";
    yesBtn.style.padding = yesPadding + "px " + (yesPadding + 10) + "px";
});

/* YES BUTTON CLICK */
yesBtn.addEventListener("click", () => {

    mainPage.classList.add("hidden");
    yayPage.classList.remove("hidden");

    setTimeout(() => {
        yayPage.classList.add("hidden");
        startCountdown();
    }, 2500);
});

/* COUNTDOWN FUNCTION */
function startCountdown() {

    popup.classList.remove("hidden");

    let count = 5;
    countDisplay.textContent = count;

    const interval = setInterval(() => {

        count--;
        countDisplay.textContent = count;

        if (count === 0) {
            clearInterval(interval);
            window.location.href = "gift.html"; 
        }

    }, 1000);
}
