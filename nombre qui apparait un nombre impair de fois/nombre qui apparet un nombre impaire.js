const prompt = require("prompt-sync")();

let tableau = [1,1,1,1,2,2,3,3,3,3,4];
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
console.log(compteur)