const prompt = require("prompt-sync")();

const tableau = Array.from({ length: 10000 }, () => Math.floor(Math.random() * 10) + 1);

console.log(tableau);
let compteur = {};

for (let i = 0; i < tableau.length; i++) {
  let el = tableau[i];
  if (compteur[el]) {
    compteur[el]++;
  } else {
    compteur[el] = 1;
  }
}

for (let el in compteur) {
  if (compteur[el] % 2 !== 0) {
    console.log(el + " apparaît un nombre impair de fois");
  }
}
