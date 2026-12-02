// Each route offers three work settings, then three ways to spend the day there.
const careerRoutes = {
  tax: {
    note: "L’IA peut produire cent propositions en une minute. Quelqu’un doit encore répondre de celle qui a été retenue.",
    settings: [
      {
        label: "Un bureau où je peux demander des preuves.",
        jobs: [
          ["Faire justifier chaque ligne d’un document.", "Contrôleur fiscal", "Vous obteniez déjà trois pièces justificatives pour valider un titre en gras. L’administration appelle ça un contrôle sur pièces."],
          ["Vérifier si un objet est bien ce que son vendeur prétend.", "Expert en antiquités", "Vous reconnaissiez un template sous trois couches de branding. À vous de repérer une commode Louis XV sous deux couches de cire et une belle histoire."],
          ["Expliquer à quelqu’un pourquoi son dossier mérite un recours.", "Médiateur administratif", "Vous passiez déjà vos journées à traduire les décisions du siège. Vous pouvez enfin aider la personne à qui on a dit non."]
        ]
      },
      {
        label: "Un lieu où quelqu’un doit poser les règles.",
        jobs: [
          ["Expliquer une règle, puis la réexpliquer avec un exemple.", "Professeur des écoles", "Vous saviez déjà ramener une réunion dispersée au sujet du jour. Cette fois, quand quelqu’un a sept ans, c’est officiel."],
          ["Trancher au milieu d’un groupe qui conteste tout.", "Arbitre de handball", "Vous accordiez du temps de parole à tout le monde. On vous remet un sifflet pour en reprendre un peu."],
          ["Ouvrir les placards et vérifier ce qu’on ne montre pas.", "Inspecteur d’hygiène alimentaire", "Vous saviez qu’une belle présentation pouvait cacher une cuisine en feu. Vous avez désormais le droit de visiter la cuisine."]
        ]
      },
      {
        label: "Une salle qui attend mon signal pour commencer.",
        jobs: [
          ["Faire monter les enchères sans perdre le fil.", "Commissaire-priseur", "Vous avez l’habitude de demander qui est prêt à mettre plus de budget. Maintenant, les gens lèvent vraiment la main."],
          ["Faire respecter un rituel auprès de gens très différents.", "Maître de cérémonie funéraire", "Vous saviez tenir un déroulé quand personne ne voulait parler. Ici, laisser un silence fait partie du métier."],
          ["Distribuer les cartes et garder un visage neutre.", "Croupier", "Vous expliquiez déjà les règles à des gens persuadés qu’elles ne s’appliquaient qu’aux autres. Cette fois, vous contrôlez la mise."]
        ]
      }
    ]
  },
  pipes: {
    note: "Le travail de maintenance devient soudain stratégique dès que tout le monde peut voir ce qui a lâché.",
    settings: [
      {
        label: "Chez des gens qui ont besoin d’un dépannage.",
        jobs: [
          ["Remonter à la source d’une fuite.", "Plombier", "Vous savez remonter jusqu’à la source d’une fuite et annoncer une intervention sans garantie de délai. Il ne reste que le diamètre des tuyaux à apprendre."],
          ["Comprendre quel petit mécanisme bloque l’accès.", "Serrurier", "Vous dépanniez déjà des gens enfermés dehors par leur propre mot de passe. La serrure, elle, ne vous demande pas votre ancienne adresse e-mail."],
          ["Remettre une cabine en mouvement.", "Technicien ascensoriste", "Vous cherchiez déjà pourquoi la production était bloquée entre deux niveaux. Cette fois, les usagers ont un bouton pour vous appeler."]
        ]
      },
      {
        label: "Dans un atelier avec du matériel à démonter.",
        jobs: [
          ["Réparer un mécanisme qu’on peut tenir dans la main.", "Horloger", "Vous avez traqué des erreurs inférieures à une seconde dans des logs. On vous propose une loupe et un objet qui vaut la peine de durer."],
          ["Dépanner une machine qui clignote et fait beaucoup de bruit.", "Réparateur de flippers", "La console clignote et refuse de rendre la bille. Pour une fois, redémarrer la machine rend vraiment quelqu’un heureux."],
          ["Faire disparaître un grésillement avant l’ouverture des portes.", "Technicien du son", "Vous avez appris à reproduire un bug qui survient uniquement dans certaines conditions. Votre prochain ticket aura une fréquence en hertz."]
        ]
      },
      {
        label: "Sur un terrain où ça se salit vite.",
        jobs: [
          ["Voir ce qui se passe sous la rue.", "Égoutier", "Vous mainteniez déjà une infrastructure dont personne ne parle quand elle fonctionne. La différence se situe surtout au niveau des bottes."],
          ["Inspecter une installation qu’on ne peut atteindre qu’en plongeant.", "Scaphandrier", "Vous n’avez jamais eu peur de plonger dans un système mal documenté. On a conservé le verbe dans la fiche de poste."],
          ["Repérer les petits visiteurs et leurs points d’entrée.", "Dératiseur", "Les incidents revenaient toujours par le même coin du système. On vous a trouvé des récurrences avec des moustaches."]
        ]
      }
    ]
  },
  bread: {
    note: "La cadence se mesure facilement. La qualité, le soin et le temps qu’ils demandent rentrent moins bien dans la même colonne.",
    settings: [
      {
        label: "Un atelier où je fabrique des choses qui se mangent.",
        jobs: [
          ["Sentir sous mes mains quand la pâte est prête.", "Boulanger", "Vous teniez à vérifier de vos mains que le produit était prêt. La pâte vous offre enfin un retour utilisateur sans réunion."],
          ["Obtenir des échantillons qui brillent et cassent net.", "Chocolatier", "Votre souci du détail vous faisait perdre une après-midi pour un pixel. On vous confie une tablette. Elle doit claquer quand on la casse."],
          ["Suivre ce qui change à l’intérieur d’une cave.", "Affineur de fromages", "Vous savez qu’un projet peut mûrir sans qu’on le relance toutes les deux heures. Le fromage pousse cette idée jusqu’au bout."]
        ]
      },
      {
        label: "Une table de travail où ce que je fais se voit tout de suite.",
        jobs: [
          ["Soigner l’allure de clients qui secouent parfois tout le salon.", "Toiletteur canin", "Le client bouge, refuse le brief et repart très content. Vous avez déjà géré pire, mais rarement quelqu’un d’aussi heureux de retrouver sa queue."],
          ["Construire une nouvelle allure mèche par mèche.", "Perruquier de théâtre", "Vous changiez déjà l’identité visuelle d’une marque avant chaque lancement. Cette fois, le changement se voit depuis le balcon."],
          ["Faire un dessin qui résiste à des années de retours.", "Tatoueur", "Vous avez passé des années à entendre « c’est validé » avant le dernier changement. Ici, tout le monde vérifie l’orthographe avant de signer."]
        ]
      },
      {
        label: "Un lieu où mon nez ou ma bouche servent d’instrument.",
        jobs: [
          ["Surveiller un lot qui fermente et goûter le résultat.", "Brasseur", "Pour une fois, quand on dit que la production mousse trop, vous pouvez ouvrir la cuve et comprendre ce qui se passe."],
          ["Composer quelque chose que les gens reconnaîtront les yeux fermés.", "Parfumeur", "Vous avez fait valider des palettes de couleurs pendant des années. L’équipe va désormais devoir se mettre d’accord sur un soupçon de vétiver."],
          ["Rédiger un rapport sur le croquant, l’odeur et l’arrière-goût.", "Dégustateur de croquettes", "Vous étiez déjà payé pour tester un produit conçu pour quelqu’un d’autre. Cette fois, le chien est le client final et son avis se mesure au nombre de secondes avant gamelle vide."]
        ]
      }
    ]
  },
  plants: {
    note: "Certains résultats demandent une saison entière. Une hausse de cadence ne fait pas arriver juillet plus tôt.",
    settings: [
      {
        label: "Dehors avec des choses qui poussent.",
        jobs: [
          ["Déplacer ce qui manque de lumière et laisser le reste pousser.", "Pépiniériste", "Vous savez repérer ce qui dépérit, déplacer ce qui manque de lumière et laisser tranquille ce qui pousse déjà. On vous confie enfin des ficus."],
          ["Prendre soin d’un endroit où le silence est apprécié.", "Jardinier de cimetière", "Vous avez entretenu des projets que plus personne ne consultait. Les vôtres feront désormais de l’ombre et des fleurs."],
          ["Prendre des décisions en regardant le ciel et la terre.", "Maraîcher", "Vous commenciez la journée par ouvrir un tableau de bord. Maintenant, vous regardez sous une feuille et vous savez déjà beaucoup de choses."]
        ]
      },
      {
        label: "Avec des êtres vivants qui ont leurs propres horaires.",
        jobs: [
          ["Déchiffrer les habitudes de pensionnaires très différents.", "Soigneur animalier", "Vous saviez reconnaître les collègues qui avaient besoin qu’on leur laisse de l’espace. Certaines de vos nouvelles connaissances ont des griffes."],
          ["Ouvrir une boîte peuplée par des milliers de travailleuses.", "Apiculteur", "On vous confie une organisation où tout le monde travaille pour la reine. La grande nouveauté, c’est le miel."],
          ["Accompagner une équipe qui refuse d’aller plus vite.", "Éleveur d’escargots", "Vous avez entendu « accélérons » pendant des années. Votre prochain cheptel vous répondra en traversant huit centimètres."]
        ]
      },
      {
        label: "Au milieu d’un écosystème dont je dois comprendre les signes.",
        jobs: [
          ["Marcher des kilomètres pour observer ce qui change.", "Garde forestier", "Vos anciens indicateurs passaient au rouge dès qu’un serveur tombait. Les nouveaux prennent la forme d’écorce, de traces et de branches cassées."],
          ["Faire pousser une récolte dans un endroit sombre.", "Cultivateur de champignons", "Vous saviez créer de bonnes conditions de travail même dans des locaux sans fenêtre. Les pleurotes y sont très sensibles."],
          ["Aller tout en haut pour savoir quelle branche peut rester.", "Élagueur-grimpeur", "Vous adressiez déjà des demandes de suppression de branches. On a enfin budgété une corde et un collègue au sol."]
        ]
      }
    ]
  },
  rail: {
    note: "Quand la cadence augmente, savoir dire « attendez » devient une compétence. On l’avait retirée de votre fiche de poste.",
    settings: [
      {
        label: "En coulisses, avec des horaires qui ont de vraies conséquences.",
        jobs: [
          ["Éviter que deux trajets incompatibles se croisent.", "Agent d’aiguillage ferroviaire", "Vous saviez déjà faire passer le projet urgent avant le projet très urgent. Désormais, votre planning a des rails."],
          ["Avoir les bonnes personnes au bon endroit avant le premier clap.", "Régisseur de cinéma", "Vous réunissiez des gens, du matériel et du café pour une démo de huit minutes. Cette fois, on a prévu des toilettes pour l’équipe."],
          ["Envoyer le bon véhicule quand quelqu’un est coincé.", "Répartiteur de dépanneuses", "Vous savez donner la priorité à une vraie urgence au milieu de douze urgences déclarées. Une voiture dans le fossé clarifie la discussion."]
        ]
      },
      {
        label: "Sur scène ou à l’image. J’en ai assez des coulisses.",
        jobs: [
          ["Jouer devant une caméra, avec un contrat et des limites claires.", "Acteur porno", "Vous savez lire un brief, discuter de ce que vous acceptez et mettre de l’énergie devant une caméra. La visio du lundi vous a surtout entraîné au troisième point."],
          ["Faire monter l’énergie d’une salle sans prendre le micro.", "Gogo danseur", "Vous étiez déjà chargé de l’ambiance dans l’équipe sans rien décider du budget. Cette fois, faire danser les gens est sur le contrat."],
          ["Répéter un geste risqué jusqu’à ce qu’il soit maîtrisé.", "Cascadeur", "Vous appeliez déjà « répétition générale » le moment où tout partait de travers. Votre nouvelle équipe insiste pour répéter avant de tomber."]
        ]
      },
      {
        label: "Dans un lieu où les gens attendent le début de quelque chose.",
        jobs: [
          ["Lire le vent avant de décider si on décolle.", "Pilote de montgolfière", "Vous savez arbitrer un lancement avec des prévisions incertaines. En vol, le calendrier partagé cède vite la place au bulletin météo."],
          ["Faire débarquer, embarquer et repartir tout le monde à temps.", "Chef d’escale portuaire", "Vous coordonniez des créneaux, des équipes et des livraisons. Quand le bateau arrive, cette fois, personne ne demande s’il faut déplacer la réunion."],
          ["Faire lever une table entière en choisissant le bon morceau.", "DJ de mariage", "Vous savez détecter quand l’audience décroche. Il vous reste à décider si le moment exige du disco ou une chenille."]
        ]
      }
    ]
  },
  books: {
    note: "Produire des réponses coûte de moins en moins cher. Trouver une réponse à laquelle on peut se fier reste du travail.",
    settings: [
      {
        label: "En tête-à-tête avec des documents qui racontent quelque chose.",
        jobs: [
          ["Trouver le bon ouvrage pour la personne qui en a besoin.", "Bibliothécaire", "Vous êtes la personne qui retrouve la bonne version du bon fichier. On vous donne un bâtiment entier pour exercer ce talent."],
          ["Reconstituer qui était lié à qui à partir d’indices dispersés.", "Généalogiste", "Vous remontiez des dépendances sur plusieurs générations. Pour votre prochain arbre, prévoyez de déchiffrer de l’écriture de 1842."],
          ["Donner un ordre durable à des cartons pleins de surprises.", "Archiviste", "Vous refusiez déjà qu’un fichier s’appelle « divers ». Le métier vous offre trois siècles de rattrapage."]
        ]
      },
      {
        label: "Face à un public qui veut comprendre ou choisir.",
        jobs: [
          ["Raconter ce qu’on regarde sans lire le cartel à voix haute.", "Guide de musée", "Vous savez expliquer des choses compliquées à quelqu’un qui a raté le début. On vous donne une salle entière pour les montrer."],
          ["Conseiller un livre à partir d’une demande très vague.", "Libraire", "Quelqu’un veut « un truc bleu et un peu triste ». C’est un vrai brief et, pour une fois, la personne repart contente si vous posez deux questions."],
          ["Donner le bon indice à des gens qui bloquent ensemble.", "Maître de jeu d’escape game", "Vous regardiez déjà des gens passer trente minutes à ignorer la documentation. Maintenant, vous avez une caméra et le droit de les aider."]
        ]
      },
      {
        label: "Dans un coin où l’on vérifie les détails que tout le monde a ratés.",
        jobs: [
          ["Débusquer des erreurs dans des textes prêts à partir.", "Correcteur de presse", "Tout le monde disait que c’était terminé. Vous avez vu la date fausse au deuxième paragraphe. C’est précisément pour ça qu’on vous paie."],
          ["Veiller à ce que les objets racontent la même histoire d’un plan à l’autre.", "Scripte de cinéma", "Vous remarquiez quand le bouton avait changé de place entre deux maquettes. Sur votre prochain plateau, ce sera la cigarette du figurant."],
          ["Transformer de minuscules fragments en récit vérifiable.", "Archéologue", "Vous savez déduire ce que l’équipe précédente essayait de faire à partir de trois traces et d’une structure à moitié détruite. On vous remet un pinceau."]
        ]
      }
    ]
  }
};
