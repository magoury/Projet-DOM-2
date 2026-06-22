document.addEventListener("DOMContentLoaded", function () {

  // Sélection des éléments du DOM
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");
  const hexLabel = document.getElementById("hex-label");

  // Fonction qui génère une couleur hexadécimale aléatoire
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Écouteur d'événement sur le bouton
  changeColorBtn.addEventListener("click", function () {
    const newColor = getRandomColor();

    // Mise à jour de la couleur de fond de la boîte via le DOM
    colorBox.style.backgroundColor = newColor;
    colorBox.style.borderColor = newColor;

    // Affichage du code hexadécimal
    hexLabel.textContent = newColor;
    hexLabel.style.color = newColor;
  });

});