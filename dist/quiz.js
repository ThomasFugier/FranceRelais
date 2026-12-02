const careers = {
  tax: {
    name: "Contrôleur fiscal",
    transfer: "Vous obteniez déjà trois pièces justificatives pour valider un titre en gras. L’administration appelle ça un contrôle sur pièces.",
    note: "L’IA peut produire cent propositions en une minute. Quelqu’un doit encore répondre de celle qui a été retenue."
  },
  pipes: {
    name: "Plombier",
    transfer: "Vous savez remonter jusqu’à la source d’une fuite et annoncer une intervention sans garantie de délai. Il ne reste que le diamètre des tuyaux à apprendre.",
    note: "Vous étiez « support ». Une fois la fuite visible sur le plafond, votre travail devient soudain stratégique."
  },
  bread: {
    name: "Boulanger",
    transfer: "Vous teniez à vérifier de vos mains que le produit était prêt. La pâte vous offre enfin un retour utilisateur sans réunion.",
    note: "Une pâte qui lève a besoin de temps. Dans un tableau de productivité, on appellerait ça de l’inactivité."
  },
  plants: {
    name: "Pépiniériste",
    transfer: "Vous savez repérer ce qui dépérit, déplacer ce qui manque de lumière et laisser tranquille ce qui pousse déjà. On vous confie enfin des ficus.",
    note: "Les plantes poussent à leur rythme. Même un très bon prompt ne transformera pas mars en juillet."
  },
  rail: {
    name: "Agent d’aiguillage ferroviaire",
    transfer: "Vous saviez déjà faire passer le projet urgent avant le projet très urgent. Désormais, votre planning a des rails.",
    note: "Quand la cadence augmente, savoir dire « attendez » devient une compétence. On l’avait retirée de votre fiche de poste."
  },
  books: {
    name: "Bibliothécaire",
    transfer: "Vous êtes la personne qui retrouve la bonne version du bon fichier. On vous donne un bâtiment entier pour exercer ce talent.",
    note: "Produire des réponses coûte de moins en moins cher. Trouver une réponse à laquelle on peut se fier reste du travail."
  }
};

const questions = [
  {
    title: "Au bureau, on vous payait surtout pour…",
    options: [
      ["tax", "Demander « pourquoi ? » jusqu’à obtenir un document signé."],
      ["pipes", "Réparer ce que personne n’osait toucher depuis 2019."],
      ["bread", "Fabriquer le truc concret promis dans le PowerPoint."],
      ["rail", "Éviter que trois urgences se rencontrent au même endroit."],
      ["plants", "Veiller sur ce qui risquait de mourir en silence."],
      ["books", "Savoir où le fichier avait vraiment été rangé."]
    ]
  },
  {
    title: "L’IA vous libère une heure. Que devient-elle ?",
    options: [
      ["bread", "Je la prends. J’aimerais déjeuner en mâchant."],
      ["tax", "Je demande à voir le calcul. Ça prend une heure."],
      ["rail", "Elle est déjà réservée pour une réunion sur le temps gagné."],
      ["plants", "Je la rends à la personne qui a passé sa soirée à corriger la démo."]
    ]
  },
  {
    title: "Le chatbot a inventé un chiffre dans le rapport. Vous faites quoi ?",
    options: [
      ["books", "Je retrouve la source et je la mets là où quelqu’un pourra la retrouver."],
      ["pipes", "Je remonte la chaîne pour savoir où ça a lâché."],
      ["tax", "Je demande qui a validé. Le silence est instructif."],
      ["rail", "Je bloque l’envoi avant que le chiffre parte chez le client."]
    ]
  },
  {
    title: "Quel nouveau tableau de bord accepteriez-vous ?",
    options: [
      ["plants", "La météo et l’heure du coucher du soleil."],
      ["bread", "Un minuteur qui sonne quand c’est prêt."],
      ["books", "Un index où chercher « version finale » et trouver la version finale."],
      ["pipes", "Un manomètre. L’aiguille ne me demande pas d’installer une mise à jour."]
    ]
  },
  {
    title: "Votre outil peut maintenant produire deux fois plus. Votre priorité ?",
    options: [
      ["rail", "Vérifier que les gens en bout de chaîne peuvent suivre."],
      ["plants", "Garder la même quantité et rendre du temps à l’équipe."],
      ["bread", "Vérifier que ce qui sort est encore bon."],
      ["books", "Savoir si quelqu’un a demandé le deuxième exemplaire."]
    ]
  },
  {
    title: "Que voudriez-vous retrouver dans votre prochain métier ?",
    options: [
      ["pipes", "Pouvoir dire « c’est réparé » et montrer que ça marche."],
      ["tax", "Le droit de dire « dossier incomplet » sans faire une slide."],
      ["bread", "Un produit fini qui disparaît parce que quelqu’un l’a mangé."],
      ["plants", "Une chose vivante dont la croissance ne dépend pas d’un pitch."],
      ["rail", "Des horaires qui ont un sens pour les gens qui en dépendent."],
      ["books", "Le plaisir d’aider quelqu’un à trouver ce qu’il cherchait."]
    ]
  }
];

const content = document.querySelector("#quiz-content");
const stepLabel = document.querySelector("#step-label");
const progress = document.querySelector("#progress");
const answers = [];
let step = 0;

function getVerdict(selected) {
  const scores = new Map();
  for (const [index, career] of selected.entries()) {
    scores.set(career, (scores.get(career) ?? 0) + (index === 0 || index === questions.length - 1 ? 2 : 1));
  }
  const highest = Math.max(...scores.values());
  return selected.findLast(career => scores.get(career) === highest);
}

function render(focusHeading = false) {
  const finished = step === questions.length;
  stepLabel.textContent = finished ? "Dossier traité" : `Question ${step + 1} sur ${questions.length}`;
  progress.value = finished ? questions.length : step + 1;
  if (finished) {
    const career = careers[getVerdict(answers)];
    content.innerHTML = `
      <p class="result-label">Affectation provisoire</p>
      <h3 class="verdict" tabindex="-1">${career.name}</h3>
      <p class="verdict-copy">${career.transfer}</p>
      <p class="result-note">${career.note}</p>
      <div class="controls">
        <button class="button button-orange" type="button" data-action="share">Partager mon verdict</button>
        <button class="text-button" type="button" data-action="restart">Refaire le bilan</button>
      </div>
      <p id="share-status" class="share-status" role="status"></p>`;
  } else {
    const question = questions[step];
    content.innerHTML = `
      <h3 tabindex="-1">${question.title}</h3>
      <div class="options">
        ${question.options.map(([career, label], index) => `
          <button class="option" type="button" data-career="${career}" data-chosen="${answers[step] === career}">
            <span aria-hidden="true">${String.fromCharCode(65 + index)}</span>${label}
          </button>`).join("")}
      </div>
      ${step > 0 ? '<div class="controls"><button class="text-button" type="button" data-action="back">Question précédente</button></div>' : ""}`;
  }
  if (focusHeading) content.querySelector("h3").focus();
}

async function shareVerdict() {
  const status = document.querySelector("#share-status");
  const career = careers[getVerdict(answers)];
  const url = location.protocol === "file:" ? undefined : new URL(location.pathname, location.origin).href;
  const text = `France Relais m’a trouvé une vocation : ${career.name}. ${career.transfer}`;
  const message = url ? `${text}\n${url}` : text;
  try {
    if (navigator.share) {
      await navigator.share({ title: "Mon verdict France Relais", text, url });
    } else {
      await navigator.clipboard.writeText(message);
      status.textContent = "Verdict copié.";
    }
  } catch (error) {
    if (error.name === "AbortError") return;
    status.textContent = message;
  }
}

content.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.career) {
    answers[step] = button.dataset.career;
    step += 1;
  } else if (button.dataset.action === "back") {
    step -= 1;
  } else if (button.dataset.action === "restart") {
    answers.length = 0;
    step = 0;
  } else if (button.dataset.action === "share") {
    void shareVerdict();
    return;
  }
  render(true);
});

render();
