const prompt = require("prompt-sync")();

function ascenseur(etageCible, conteur = 0) {
  if (conteur == etageCible) {
    console.log("Vous êtes arrivé à l'étage " + etageCible);
    return; // condition d'arrêt
  }

  if (etageCible > conteur) {
    conteur += 2;
    console.log("Montée à l'étage " + conteur);
  } else {
    conteur -= 1;
    console.log("Descente à l'étage " + conteur);
  }

  // appel récursif pour continuer 
  ascenseur(etageCible, conteur);
}

let etage = +prompt("Dans quel étage voulez-vous aller ? ");
ascenseur(etage);
