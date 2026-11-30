(function () {
  const titre = document.getElementById("question-titre");
  const reponses = document.getElementById("reponses");
  const barre = document.querySelector(".progression .barre");
  const avancement = document.getElementById("avancement");

  const choix = JSON.parse(sessionStorage.getItem("choix") || "[]");

  function afficherQuestion(index) {
    if (index >= QUESTIONS.length) {
      sessionStorage.setItem("choix", JSON.stringify(choix));
      window.location.href = "resultat.html";
      return;
    }

    const question = QUESTIONS[index];
    titre.textContent = question.q;
    reponses.innerHTML = "";
    avancement.textContent =
      "Question " + (index + 1) + " / " + QUESTIONS.length;
    barre.style.width = (index / QUESTIONS.length) * 100 + "%";

    question.answers.forEach(function (reponse, numero) {
      const bouton = document.createElement("button");
      bouton.className = "reponse";
      bouton.type = "button";
      bouton.textContent = reponse.t;
      bouton.addEventListener("click", function () {
        choix.push(numero);
        sessionStorage.setItem("choix", JSON.stringify(choix));
        afficherQuestion(index + 1);
      });
      reponses.appendChild(bouton);
    });
  }

  afficherQuestion(choix.length);
})();
