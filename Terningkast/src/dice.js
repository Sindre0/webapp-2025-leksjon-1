export function dice() {
  const diceFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];

  function kastTerning() {
    return Math.floor(Math.random() * 6);
  }

  document.getElementById("throwDice").addEventListener("click", function() {
    document.getElementById("number1").textContent = diceFaces[kastTerning()];
    document.getElementById("number2").textContent = diceFaces[kastTerning()];
  });
}
