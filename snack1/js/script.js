/* Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.
 */
let bici = [
    { nome: "bici1", peso: 85 },
    { nome: "bici2", peso: 247 },
    { nome: "bici3", peso: 124 },
    { nome: "bici4", peso: 74 },
    { nome: "bici5", peso: 155 }
];
let biciPesoMinore = bici[0]
for (let i = 0; i < bici.length; i++) {
    if (biciPesoMinore.peso > bici[i].peso) {
        biciPesoMinore = bici[i]
    }
}

console.log(biciPesoMinore);