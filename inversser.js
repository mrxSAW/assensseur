const prompt = require("prompt-sync")();

let etage = +prompt("Dans quel étage voulez-vous aller ? ");
let conteur = 0;
let nmove = 0;
do {
         if (etage > conteur) {
    conteur += 3; 
    console.log("Montée à l'étage " + conteur);
    nmove++;
  } 
  else if (etage < conteur) {
    conteur -= 2; 
    console.log("Descente à l'étage " + conteur);
    nmove++;
  }
} while (etage !== conteur);

console.log("Vous êtes arrivé à l'étage " + etage);
console.log("Nombre de mouvements : " + nmove);