function genererCarteAdditionnelle(): number {
  const valeurs: number[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11];
  const indiceAleatoire = Math.floor(Math.random() * valeurs.length);
  return valeurs[indiceAleatoire];
}

function deciderActionDure(scoreJoueur: number, carteCroupier: number): string {
  if (scoreJoueur > 21) return "Perdu";
  else if (scoreJoueur <= 8) return "Tirer";
  else if (scoreJoueur == 9) return (carteCroupier >= 3 && carteCroupier <= 6) ? "Doubler" : "Tirer";
  else if (scoreJoueur == 10 || scoreJoueur == 11) return (carteCroupier <= 9) ? "Doubler" : "Tirer";
  else if (scoreJoueur == 12) return (carteCroupier >= 4 && carteCroupier <= 6) ? "Rester" : "Tirer";
  else if (scoreJoueur >= 13 && scoreJoueur <= 16) return (carteCroupier <= 6) ? "Rester" : "Tirer";
  else return "Rester";
}

function valeur(c: string): number {
  if (!isNaN(Number(c))) return Number(c);
  switch (c) {
    case "A": case "As": return 11;
    case "K": case "Q": case "J": case "10": return 10;
    default: return 0;
  }
}

function evaluerMain(totalJoueur: number, totalCroupier: number): string {
  if (totalJoueur > 21) {
    return "PERDU";
  }
  if (totalCroupier > 21) {
    return "GAGNÉ";
  }
  if (totalJoueur > totalCroupier) {
    return "GAGNÉ";
  }
  if (totalJoueur < totalCroupier) {
    return "PERDU";
  }
  return "ÉGALITÉ";
}

function simulerUneMain() {

  let c1_valeur: number = genererCarteAdditionnelle();
  let c2_valeur: number = genererCarteAdditionnelle();
  let A: number = c1_valeur + c2_valeur;

  let B: number = genererCarteAdditionnelle();
  let C_CROUPIER_CACHE: number = genererCarteAdditionnelle();
  let totalCroupierInitial: number = B + C_CROUPIER_CACHE;

  let decisionFinale: string = "";
  let mainsJoueur: { total: number, decision: string, cartes: number[] }[] = [];
  let resultatsMain: { resultat: string, totalFinal: number, evaluation: string }[] = [];

  if (A === 21) {
    decisionFinale = "Blackjack";
  } else {
    decisionFinale = "";
  }

  if (decisionFinale === "") {
    if (A > 21) {
      decisionFinale = "Perdu";
    } else {
      if (A <= 8) {
        decisionFinale = "Tirer";
      }
      else if (A == 9) {
        decisionFinale = (B >= 3 && B <= 6) ? "Doubler" : "Tirer";
      }
      else if (A == 10 || A == 11) {
        decisionFinale = (B <= 9) ? "Doubler" : "Tirer";
      }
      else if (A == 12) {
        decisionFinale = (B >= 4 && B <= 6) ? "Rester" : "Tirer";
      }
      else if (A >= 13 && A <= 16) {
        decisionFinale = (B <= 6) ? "Rester" : "Tirer";
      }
      else {
        decisionFinale = "Rester";
      }
    }
  }

  let x: any = genererCarteAdditionnelle();
  let y: number = genererCarteAdditionnelle();
  let carte: number = genererCarteAdditionnelle();
  let joueur: number = x + y;

  if (decisionFinale === "") {
    if (joueur > 21) {
      decisionFinale = "Perdu";
    } else {
      if (joueur >= 3) {
        if (carte == 5 || carte == 6) {
          decisionFinale = "Doubler";
        } else {
          decisionFinale = "Tirer";
        }
      }
      else {
        decisionFinale = "Tirer";
      }
    }
  }

  let joueur3: number = c1_valeur + c2_valeur;
  let carte3: number = B;

  if (decisionFinale === "") {
    let estPaire: boolean = c1_valeur === c2_valeur;

    if (estPaire) {
      if (joueur3 === 22) {
        decisionFinale = "Partager";
      }
      else if (joueur3 === 16) {
        decisionFinale = "Partager";
      }
      else {
        decisionFinale = "Tirer";
      }
    }
  }

  if (decisionFinale === "Partager") {

    mainsJoueur.push({ total: c1_valeur, decision: "Tirer", cartes: [c1_valeur, genererCarteAdditionnelle()] });
    mainsJoueur.push({ total: c2_valeur, decision: "Tirer", cartes: [c2_valeur, genererCarteAdditionnelle()] });

    decisionFinale = "Partage_Gere";

  } else {
    mainsJoueur.push({ total: A, decision: decisionFinale, cartes: [A] });
  }

  let totalCroupier = totalCroupierInitial;

  for (let i = 0; i < mainsJoueur.length; i++) {
    let main = mainsJoueur[i];
    let mainTotal = main.total;
    let mainDecision = main.decision;

    let estMainAses = (c1_valeur === 11 && c2_valeur === 11 && mainsJoueur.length === 2);
    let cartesAdditionnellesCompteur = 0;

    if (mainDecision === "Tirer" || mainsJoueur.length === 2) {

      while (mainDecision === "Tirer" && mainTotal <= 21) {

        if (estMainAses && cartesAdditionnellesCompteur >= 1) {
          mainDecision = "Rester";
          break;
        }

        let nouvelleCarte = genererCarteAdditionnelle();
        mainTotal += nouvelleCarte;
        cartesAdditionnellesCompteur++;

        if (mainTotal > 21) {
          mainDecision = "Perdu";
          break;
        }

        let actionSuivante = deciderActionDure(mainTotal, B);

        if (actionSuivante === "Rester" || actionSuivante === "Doubler") {
          mainDecision = "Rester";
          break;
        }
      }
    }

    resultatsMain.push({ resultat: mainDecision, totalFinal: mainTotal, evaluation: "" });
  }

  while (totalCroupier < 17) {
    let nouvelleCarte = genererCarteAdditionnelle();
    totalCroupier += nouvelleCarte;
  }

  console.log("\n=====================================");
  console.log("RÉSULTATS FINAUX DE LA MAIN");
  console.log(`Cartes Joueur: ${c1_valeur} + ${c2_valeur} = ${A}`);
  console.log(`Carte Croupier Visible: ${B}`);
  console.log(`Total Croupier Final: ${totalCroupier}`);
  console.log("-------------------------------------");

  resultatsMain.forEach((res, index) => {
    if (res.resultat === "Blackjack") {
      res.evaluation = "BLACKJACK GAGNÉ";
    }
    else if (res.resultat !== "Perdu") {
      res.evaluation = evaluerMain(res.totalFinal, totalCroupier);
    } else {
      res.evaluation = "PERDU";
    }

    console.log(`Main ${index + 1}: Action Initiale: ${decisionFinale} | Total Final: ${res.totalFinal} -> **${res.evaluation}**`);
  });
  console.log("=====================================");
}
simulerUneMain();