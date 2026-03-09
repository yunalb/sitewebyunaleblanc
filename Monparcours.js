document.addEventListener("DOMContentLoaded", () => {
    const descriptions={
        "Ecolem.jpg":"J'ai fait mon école maternelle à l'école Henri Barbusse à Lanester.",
        "Ecolep.png":"J'ai fait mon école primaire à l'école Henri Barbusse à Lanester.",
        "College.png":"Diplômé du brevet mention Très Bien au collège Jean Lurçat, j'y ai suivi un cursus bilingue Allemand LV1, l'option Latin et la classe à horaire aménagés Théâtre (CHAT).",
        "Lycee.png":"Issue d'un cursus scientifique au Lycée Jean Macé, j'ai obtenu le double diplôme Abibac (Baccalauréat et Abiture) avec pour les deux la mention Bien. Après une classe de Première avec les spécialités Mathématiques, Physique-Chimie et SVT, j'ai poursuivi en Terminale avec les spécialités Mathématiques et Physique-Chimie, complétées par l'option Mathématiques expertes.",
        "ensibs.png.jpeg":"Actuellement en cycle préparatoire intégré à l'ENSIBS, j'ai choisi de suivre l'option Génie Civil. Mon objectif est d'intégrer cette même filière pour mon cycle ingénieur, afin de concrétiser mon projet professionnel dans ce secteur.",
    };
    const zone =document.getElementById("description-text");
    document.addEventListener("click", (e) => {
        const nom = e.target.getAttribute("src");
        zone.textContent=descriptions[nom]|| "Aucune description disponible.";
    })
})