(function () {
  const choix = JSON.parse(sessionStorage.getItem("choix") || "[]");
  const maximum = QUESTIONS.length;
  const score = choix.reduce(function (total, numero, index) {
    return total + (QUESTIONS[index].answers[numero]
      ? QUESTIONS[index].answers[numero].p
      : 0);
  }, 0);

  const grade =
    GRADES.find(function (g) {
      return score >= g.min && score <= g.max;
    }) || GRADES[GRADES.length - 1];

  document.getElementById("note-finale").textContent =
    score + " / " + maximum;
  document.getElementById("grade-titre").textContent = grade.titre;
  document.getElementById("grade-texte").textContent = grade.texte;

  const corrige = document.getElementById("corrige");
  const erreurs = [];

  choix.forEach(function (numero, index) {
    const question = QUESTIONS[index];
    if (!question) return;
    const donnee = question.answers[numero];
    if (donnee && donnee.p === 1) return;

    const bonne = question.answers.find(function (a) {
      return a.p === 1;
    });

    const bloc = document.createElement("div");
    bloc.className = "corrige-item";

    const enonce = document.createElement("p");
    enonce.className = "q";
    enonce.textContent = (index + 1) + ". " + question.q;
    bloc.appendChild(enonce);

    const votre = document.createElement("p");
    votre.className = "mauvaise";
    votre.textContent =
      "Votre réponse : " + (donnee ? donnee.t : "aucune réponse");
    bloc.appendChild(votre);

    if (bonne) {
      const correction = document.createElement("p");
      correction.className = "bonne";
      correction.textContent = "Bonne réponse : " + bonne.t;
      bloc.appendChild(correction);
    }

    erreurs.push(bloc);
  });

  if (erreurs.length > 0) {
    const titre = document.createElement("h3");
    titre.textContent = "Corrigé — à réviser avant la prochaine machine";
    corrige.appendChild(titre);
    erreurs.forEach(function (bloc) {
      corrige.appendChild(bloc);
    });
  } else if (choix.length === maximum) {
    const parfait = document.createElement("p");
    parfait.className = "bonne parfait";
    parfait.textContent =
      "Aucune erreur au corrigé. Le comité est impressionné, et légèrement méfiant.";
    corrige.appendChild(parfait);
    corrige.style.display = "block";
  }

  if (erreurs.length > 0) corrige.style.display = "block";

  const champNom = document.getElementById("champ-nom");
  const certificat = document.getElementById("certificat");
  const nomCertificat = document.getElementById("nom-certificat");
  const dateCertificat = document.getElementById("date-certificat");
  const noteCertificat = document.getElementById("note-certificat");
  const gradeCertificat = document.getElementById("grade-certificat");

  function genererCertificat() {
    const nom = champNom.value.trim() || "Technicien Anonyme N°42";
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
      const nom = champNom.value.trim() || "Technicien Anonyme N°42";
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
