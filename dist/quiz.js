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
      ["tax", "Le droit de dire « il manque un justificatif » sans faire une slide."],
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
const questionCount = questions.length + 2;
const answers = [];
let step = 0;
progress.max = questionCount;

function getRoute(selected) {
  const profileAnswers = selected.slice(0, questions.length);
  const scores = new Map();
  for (const [index, profile] of profileAnswers.entries()) {
    scores.set(profile, (scores.get(profile) ?? 0) + (index === 0 || index === questions.length - 1 ? 2 : 1));
  }
  const highest = Math.max(...scores.values());
  return careerRoutes[profileAnswers.findLast(profile => scores.get(profile) === highest)];
}

function getQuestion(index, selected) {
  if (index < questions.length) return questions[index];
  const route = getRoute(selected);
  if (index === questions.length) {
    return {
      title: "Où voulez-vous passer vos journées ?",
      options: route.settings.map(({ label }, setting) => [String(setting), label])
    };
  }
  const setting = route.settings[selected[questions.length]];
  return {
    title: "Qu’est-ce que vous aimeriez y faire ?",
    options: setting.jobs.map(([label], job) => [String(job), label])
  };
}

function getVerdict(selected) {
  const route = getRoute(selected);
  const setting = route.settings[selected[questions.length]];
  const [, name, transfer] = setting.jobs[selected[questions.length + 1]];
  return { name, transfer, note: route.note };
}

function render(focusHeading = false) {
  const finished = step === questionCount;
  stepLabel.textContent = finished ? "Test terminé" : `Question ${step + 1} sur ${questionCount}`;
  progress.value = finished ? questionCount : step + 1;
  if (finished) {
    const career = getVerdict(answers);
    content.innerHTML = `
      <div class="quiz-result">
        <p class="result-label">Votre nouveau métier</p>
        <h3 class="verdict" tabindex="-1">${career.name}</h3>
        <p class="verdict-copy">${career.transfer}</p>
        <p class="result-note">${career.note}</p>
        <div class="controls">
          <button class="button button-red" type="button" data-action="share">Partager mon verdict</button>
          <button class="text-button" type="button" data-action="restart">Refaire le test</button>
        </div>
        <p id="share-status" class="share-status" role="status"></p>
      </div>`;
  } else {
    const question = getQuestion(step, answers);
    const lastKey = String.fromCharCode(64 + question.options.length);
    content.innerHTML = `
      <div class="quiz-question">
        <h3 tabindex="-1">${question.title}</h3>
        <div class="options">
          ${question.options.map(([answer, label], index) => {
            const key = String.fromCharCode(65 + index);
            return `
              <button class="option" type="button" data-answer="${answer}" data-chosen="${answers[step] === answer}" aria-keyshortcuts="${key}">
                <span aria-hidden="true">${key}</span>${label}
              </button>`;
          }).join("")}
        </div>
        <div class="quiz-tools">
          ${step > 0 ? '<button class="text-button" type="button" data-action="back">Question précédente</button>' : ""}
          <p class="keyboard-hint">Touches A à ${lastKey}</p>
        </div>
      </div>`;
  }
  if (focusHeading) content.querySelector("h3").focus();
}

async function shareVerdict() {
  const status = document.querySelector("#share-status");
  const career = getVerdict(answers);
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
  if (button.dataset.answer !== undefined) {
    if (answers[step] !== button.dataset.answer) answers.length = step;
    answers[step] = button.dataset.answer;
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

content.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || !/^[a-f]$/i.test(event.key)) return;
  const index = event.key.toUpperCase().charCodeAt(0) - 65;
  const option = content.querySelectorAll(".option")[index];
  if (!option) return;
  event.preventDefault();
  option.click();
});

render();
