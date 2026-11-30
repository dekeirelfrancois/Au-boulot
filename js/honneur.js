(function () {
  const corps = document.querySelector("#classement tbody");
  const zoneVide = document.getElementById("classement-vide");
  const entrees = JSON.parse(localStorage.getItem("honneur") || "[]");

  entrees.sort(function (a, b) {
    return b.score - a.score;
  });

  if (entrees.length === 0) {
    zoneVide.style.display = "block";
    return;
  }

  const medailles = ["🥇", "🥈", "🥉"];

  entrees.forEach(function (entree, index) {
    const ligne = document.createElement("tr");

    const rang = document.createElement("td");
    rang.className = "rang";
    rang.textContent = medailles[index] || "#" + (index + 1);

    const nom = document.createElement("td");
    nom.textContent = entree.nom;

    const note = document.createElement("td");
    note.textContent = entree.score + " / " + entree.maximum;

    const grade = document.createElement("td");
    grade.textContent = entree.grade;

    ligne.appendChild(rang);
    ligne.appendChild(nom);
    ligne.appendChild(note);
    ligne.appendChild(grade);
    corps.appendChild(ligne);
  });

  document
    .getElementById("bouton-effacer")
    .addEventListener("click", function () {
      if (
        window.confirm(
          "Effacer tout le tableau d'honneur ? Les bricolages douteux, eux, resteront."
        )
      ) {
        localStorage.removeItem("honneur");
        window.location.reload();
      }
    });
})();
