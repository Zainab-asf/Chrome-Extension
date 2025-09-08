const quotes = [
  "The best way to predict the future is to invent it.",
  "Do one thing every day that scares you.",
  "Simplicity is the ultimate sophistication.",
  "In the middle of difficulty lies opportunity.",
  "Happiness depends upon ourselves.",
  "Dream big and dare to fail.",
  "Act as if what you do makes a difference. It does."
];

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("new-quote");
  const copyBtn = document.getElementById("copy-quote");
  const quoteText = document.getElementById("quote");

  button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];
  });

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(quoteText.textContent).then(() => {
      copyBtn.textContent = "✅ Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Quote"), 1500);
    });
  });
});
