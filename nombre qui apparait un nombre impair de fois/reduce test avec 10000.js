const prompt = require("prompt-sync")();

const tableau = Array.from({ length: 10000 }, () => Math.floor(Math.random() * 10) + 1);

console.log(tableau);

// Étape 1 : compter combien de fois chaque nombre apparaît
const compteur = tableau.reduce((acc, el) => {
  acc[el] = (acc[el] || 0) + 1;
  return acc;
}, {}); // acc = accumulateur, objet vide au départ

// Étape 2 : garder les nombres qui apparaissent un NOMBRE IMPAIR de fois
const resultats = Object.keys(compteur) // ["1", "2", "3", "4"]
  .filter(el => compteur[el] % 2 !== 0) // garde ceux qui apparaissent 1, 3, 5... fois
  .map(Number); // transforme "3" → 3 (en nombre)

// Étape 3 : afficher
console.log("Les nombres qui apparaissent un nombre impair de fois sont :", resultats);
