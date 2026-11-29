(function () {
  const reponses = JSON.parse(sessionStorage.getItem("reponses") || "[]");
  const score = reponses.reduce(function (total, points) {
    return total + points;
  }, 0);
  const maximum = QUESTIONS.length * 3;

  const grade =
    GRADES.find(function (g) {
      return score >= g.min && score <= g.max;
    }) || GRADES[GRADES.length - 1];

  document.getElementById("note-finale").textContent =
    score + " / " + maximum;
  document.getElementById("grade-titre").textContent = grade.titre;
  document.getElementById("grade-texte").textContent = grade.texte;

  const champNom = document.getElementById("champ-nom");
  const certificat = document.getElementById("certificat");
  const nomCertificat = document.getElementById("nom-certificat");
  const dateCertificat = document.getElementById("date-certificat");
  const noteCertificat = document.getElementById("note-certificat");
  const gradeCertificat = document.getElementById("grade-certificat");

  function genererCertificat() {
    const nom = champNom.value.trim() || "Collègue Anonyme N°42";
    nomCertificat.textContent = nom;

    const options = { day: "numeric", month: "long", year: "numeric" };
    dateCertificat.textContent =
      "Fait le " + new Date().toLocaleDateString("fr-FR", options);
    noteCertificat.textContent =
      "Score officiel : " + score + " / " + maximum;
    gradeCertificat.textContent = grade.titre;

    certificat.classList.add("visible");
  }

  document
    .getElementById("bouton-certificat")
    .addEventListener("click", genererCertificat);

  champNom.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Enter") genererCertificat();
  });

  document
    .getElementById("bouton-imprimer")
    .addEventListener("click", function () {
      if (!certificat.classList.contains("visible")) genererCertificat();
      window.print();
    });

  document
    .getElementById("bouton-enregistrer")
    .addEventListener("click", function () {
      const nom = champNom.value.trim() || "Collègue Anonyme N°42";
      const entrees = JSON.parse(localStorage.getItem("honneur") || "[]");
      entrees.push({
        nom: nom,
        score: score,
        maximum: maximum,
        grade: grade.titre,
        date: new Date().toISOString(),
      });
      localStorage.setItem("honneur", JSON.stringify(entrees));
      const bouton = document.getElementById("bouton-enregistrer");
      bouton.textContent = "Enregistré ! Voir le tableau d'honneur →";
      bouton.disabled = true;
    });
})();
