(function () {
  const titre = document.getElementById("question-titre");
  const reponses = document.getElementById("reponses");
  const barre = document.querySelector(".progression .barre");
  const avancement = document.getElementById("avancement");

  const reponsesDonnees = JSON.parse(
    sessionStorage.getItem("reponses") || "[]"
  );

  function afficherQuestion(index) {
    if (index >= QUESTIONS.length) {
      sessionStorage.setItem("reponses", JSON.stringify(reponsesDonnees));
      window.location.href = "resultat.html";
      return;
    }

    const question = QUESTIONS[index];
    titre.textContent = question.q;
    reponses.innerHTML = "";
    avancement.textContent =
      "Question " + (index + 1) + " / " + QUESTIONS.length;
    barre.style.width = (index / QUESTIONS.length) * 100 + "%";

    question.answers.forEach(function (reponse) {
      const bouton = document.createElement("button");
      bouton.className = "reponse";
      bouton.type = "button";
      bouton.textContent = reponse.t;
      bouton.addEventListener("click", function () {
        reponsesDonnees.push(reponse.p);
        sessionStorage.setItem(
          "reponses",
          JSON.stringify(reponsesDonnees)
        );
        afficherQuestion(index + 1);
      });
      reponses.appendChild(bouton);
    });
  }

  afficherQuestion(reponsesDonnees.length);
})();
