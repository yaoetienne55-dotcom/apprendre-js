// Jour 1

// Exercice 1

let prenom = "Etienne";
let âge = 22;
let estEtudiant = true;

console.log(prenom, âge, estEtudiant);

// Exercice 2

console.log("Bonjour, je m'appelle", prenom);
console.log("j'ai", âge, "ans");

// Exercice 3 : Liste simple

const mesFruits = ["mangue", "Banane", "Papaye"];
console.log(mesFruits[0]);
console.log(mesFruits.length);

// Exercice 4 : Objet simple

let personne = {
  prenom,
  âge,
  ville: "songon",
};

console.log(personne.prenom);
console.log(personne.ville);

// Exercice 5 : Mini challenge (bonus)

const nom = "Kouakou";
const sport = "football";
const pays = "Côte d'ivoire ";

console.log(nom, "aime le", sport, "et habite en", pays);

// JOUR 2 : Opérateurs, Comparaisons et Conditions

// Exercice 1 : calcul simple

const x = 20;
const y = 5;
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);

//Exercice 2 : Comparaisons

const a = 10;
const b = "10";

console.log(a == b);
console.log(a === b);

/* 
1) Nous pouvons remarque que losqu'on applique le signe (==) il nous renvoi un booleen
true car il compare juste les valeurs et non les types de donnée.

2) Dans le deuxième cas il nous renvoi un booleen false car il comparaison strictement (===) les valeurs et les types 
pour donner des résultats justes.  
*/

// Exercice 3 : Majeur ou mineur

let age = 18;

if (age >= 18) {
  console.log(`Accès autorisé`);
} else {
  console.log(`Accès refusé`);
}

// Exercice 4 : Noe scolaire

const note = 15;

if (note >= 16) {
  console.log(`Très bien`);
} else if (note >= 14) {
  console.log(`Bien`);
} else if (note >= 10) {
  console.log(`Passable`);
} else {
  console.log(`Echec`);
}

// Exercice 5 : Mini challenge (logique)

let heure = 16;

if (heure >= 6 && heure <= 11) {
  console.log(`Bonjour`);
} else if (heure >= 12 && heure <= 17) {
  console.log(`Bon après-midi`);
} else if (heure >= 18 && heure <= 22) {
  console.log(`Bonsoir`);
} else {
  console.log(`Bonne nuit`);
}

for (let i = 0; i <= 20; i++) {
  if (i % 3 === 0) {
    console.log(`Multiple de 3 :`, i);
  }
}

let n = 9;

if (n % 2 === 0) {
  console.log(`pair`);
} else {
  console.log(`impair`);
}
// Exercice 1
for (let i = 0; i <= 10; i++) {
  console.log(i);
}

// Exercice 2
let prix = 0;
for (let i = 0; i <= 10; i++) {
  console.log((prix += 2000));
}

// Exercice 3

let count = 0;

for (let i = 1; i <= 10; i++) {
  if (i > 5) {
    count += 1;
  }
}

console.log(count);
