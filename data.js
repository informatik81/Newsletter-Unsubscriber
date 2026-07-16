// Base de connaissances des objections commerciales IT
// Chaque catégorie regroupe des objections liées à un type de prestation ou à un frein générique.
// Chaque objection propose : le contexte psychologique, 2-3 réponses argumentées et une technique associée.

const OBJECTIONS_DB = [
  {
    id: "msp",
    label: "Infogérance / MSP",
    icon: "🖥️",
    color: "#2563eb",
    items: [
      {
        id: "msp-1",
        objection: "On a déjà un informaticien / un prestataire en interne.",
        contexte: "Le prospect pense que le sujet est déjà couvert et ne voit pas l'intérêt de comparer.",
        reponses: [
          "Très bien, qui s'occupe de la supervision de vos serveurs en dehors des heures de bureau, la nuit ou le week-end ? C'est justement là qu'un MSP prend le relais en complément, pas en remplacement.",
          "C'est rassurant d'avoir quelqu'un en interne. Beaucoup de nos clients gardent leur informaticien, mais nous prenons en charge la supervision 24/7, la sécurité et la partie invisible pour qu'il se concentre sur les projets à valeur ajoutée.",
          "Sur les 12 derniers mois, combien de temps votre équipe a-t-elle passé sur de la maintenance corrective plutôt que sur des projets stratégiques ?"
        ],
        technique: "Reformulation + complémentarité (pas de remplacement, mais renfort)"
      },
      {
        id: "msp-2",
        objection: "C'est trop cher, on gérera nous-mêmes en cas de problème.",
        contexte: "Le prospect compare le coût visible de l'abonnement au coût invisible de l'inaction.",
        reponses: [
          "Combien coûte une heure d'arrêt de votre activité aujourd'hui ? La plupart de nos clients découvrent que le coût d'une panne de 24h dépasse largement un an d'abonnement MSP.",
          "Le tarif que je vous propose inclut la supervision proactive : on détecte 80% des pannes avant qu'elles ne bloquent votre activité. C'est un coût prévisible contre un risque imprévisible.",
          "Je comprends. Beaucoup de dirigeants raisonnent en coût direct. Puis-je vous montrer le calcul du coût d'une interruption d'activité dans votre secteur ?"
        ],
        technique: "Chiffrage du risque (coût de l'inaction vs coût de la solution)"
      },
      {
        id: "msp-3",
        objection: "On n'a jamais eu de gros problème informatique, donc pas besoin.",
        contexte: "Biais de normalité : l'absence d'incident passé est perçue comme une garantie future.",
        reponses: [
          "C'est une bonne nouvelle, et c'est justement le moment idéal pour sécuriser cette situation avant qu'un incident ne survienne, plutôt qu'après.",
          "Le fait de ne pas avoir eu d'incident majeur peut aussi vouloir dire que vous n'avez pas encore identifié les failles. On propose un audit gratuit pour objectiver la situation.",
          "Beaucoup de nos clients nous ont contactés justement après leur premier incident. L'idée, c'est d'éviter d'être dans cette situation."
        ],
        technique: "Prévention vs réaction + proposition d'audit à faible engagement"
      },
      {
        id: "msp-4",
        objection: "On veut rester indépendants, pas dépendre d'un prestataire externe.",
        contexte: "Peur de perdre le contrôle ou d'être captif d'un fournisseur.",
        reponses: [
          "C'est légitime. Notre contrat prévoit une réversibilité complète : la documentation, les accès et les configurations vous appartiennent, vous pouvez partir à tout moment.",
          "L'objectif n'est pas de vous rendre dépendants mais de vous libérer du temps opérationnel pour que vous gardiez le contrôle stratégique de votre SI.",
          "On peut démarrer sur un périmètre limité (ex : la sauvegarde uniquement) pour que vous testiez la relation avant d'aller plus loin."
        ],
        technique: "Réassurance contractuelle + démarrage progressif (pied dans la porte)"
      },
      {
        id: "msp-5",
        objection: "On a déjà signé avec un concurrent / on est sous contrat.",
        contexte: "Le prospect ferme la porte pour éviter une négociation qu'il juge inutile.",
        reponses: [
          "Pas de souci, quand se termine votre contrat actuel ? Je peux revenir vers vous 2 mois avant l'échéance avec une proposition comparative.",
          "Très bien. Puis-je vous demander ce qui vous plaît le moins dans votre prestataire actuel, pour que je vous tienne informé si on peut répondre à ce point précis ?",
          "Je comprends, ce n'est pas le bon moment pour changer. Est-ce que je peux rester en contact pour vous partager un audit gratuit de votre infrastructure, sans engagement ?"
        ],
        technique: "Semer pour plus tard + question de découverte sur l'insatisfaction"
      }
    ]
  },
  {
    id: "rgpd",
    label: "RGPD / Conformité",
    icon: "🔐",
    color: "#7c3aed",
    items: [
      {
        id: "rgpd-1",
        objection: "On est une petite structure, le RGPD ne nous concerne pas vraiment.",
        contexte: "Croyance erronée que le RGPD ne s'applique qu'aux grandes entreprises.",
        reponses: [
          "Le RGPD s'applique dès qu'une entreprise traite des données personnelles, quelle que soit sa taille. Les PME sont d'ailleurs de plus en plus contrôlées par la CNIL, avec des amendes qui peuvent atteindre plusieurs milliers d'euros même pour une petite structure.",
          "Vos clients, vos salariés, vos prospects : dès que vous avez un fichier client ou une newsletter, vous êtes concerné. On peut faire un diagnostic rapide de 30 minutes pour objectiver votre niveau de risque.",
          "C'est une idée reçue fréquente. En réalité, la taille de l'entreprise influence surtout la complexité de la mise en conformité, pas l'obligation elle-même."
        ],
        technique: "Correction de croyance + preuve par le risque réglementaire"
      },
      {
        id: "rgpd-2",
        objection: "On n'a jamais eu de contrôle de la CNIL, pourquoi s'en préoccuper maintenant ?",
        contexte: "Absence de sanction passée perçue comme absence de risque futur.",
        reponses: [
          "Les contrôles de la CNIL augmentent chaque année, et ils font souvent suite à une plainte d'un salarié, d'un client ou d'un concurrent. Le risque n'est pas seulement le contrôle proactif.",
          "Au-delà de la CNIL, une violation de données (piratage, perte de fichier) vous oblige légalement à notifier sous 72h. Sans procédure en place, c'est là que le vrai risque financier et réputationnel apparaît.",
          "Être en conformité, c'est aussi un argument commercial : de plus en plus de vos clients grands comptes exigent une preuve de conformité RGPD dans leurs appels d'offres."
        ],
        technique: "Risque caché (violation de données) + argument commercial positif"
      },
      {
        id: "rgpd-3",
        objection: "C'est trop compliqué et ça va nous prendre trop de temps en interne.",
        contexte: "Peur de la charge de travail et de la complexité juridique/technique.",
        reponses: [
          "C'est justement pour ça qu'on propose un accompagnement clé en main : on fait l'audit, on rédige les registres et les procédures, vous validez. Le temps que ça vous demande est réduit à quelques heures de validation.",
          "On découpe la mise en conformité en étapes courtes et priorisées : d'abord les risques majeurs, puis le reste. Vous n'avez pas besoin de tout faire en une fois.",
          "Beaucoup de nos clients pensaient la même chose avant de commencer, et ont été surpris par la simplicité du parcours qu'on propose."
        ],
        technique: "Réduction de la charge perçue + méthode par étapes"
      },
      {
        id: "rgpd-4",
        objection: "Notre DPO / juriste interne s'en occupe déjà.",
        contexte: "Le prospect pense la compétence déjà couverte en interne.",
        reponses: [
          "Très bien, on intervient souvent en complément du DPO pour la partie technique : chiffrement, gestion des accès, sécurisation des sauvegardes, que le DPO ne maîtrise pas toujours.",
          "Est-ce que votre DPO dispose des outils techniques pour auditer vos systèmes d'information, ou principalement la partie juridique et documentaire ?",
          "On peut proposer un audit croisé gratuit pour identifier les angles morts entre la conformité documentaire et la réalité technique de votre infrastructure."
        ],
        technique: "Complémentarité juridique / technique"
      }
    ]
  },
  {
    id: "cyber",
    label: "Cybersécurité",
    icon: "🛡️",
    color: "#dc2626",
    items: [
      {
        id: "cyber-1",
        objection: "On n'est pas une cible, on est trop petits pour intéresser des hackers.",
        contexte: "Biais de fausse sécurité, les PME pensent être invisibles aux attaquants.",
        reponses: [
          "C'est l'inverse : les PME sont devenues la cible privilégiée car elles sont souvent moins protégées que les grands groupes. La majorité des attaques par ransomware touchent aujourd'hui des structures de moins de 50 salariés.",
          "Les attaques sont aujourd'hui automatisées et scannent l'ensemble d'internet sans distinction de taille. Ce n'est pas une question de 'être une cible', mais d'être une opportunité facile ou non.",
          "Puis-je vous demander : si vos données ou votre système étaient bloqués demain matin par un ransomware, combien de temps votre activité pourrait-elle tenir sans accès à vos outils ?"
        ],
        technique: "Correction de croyance + question projective sur l'impact"
      },
      {
        id: "cyber-2",
        objection: "On a déjà un antivirus, c'est suffisant.",
        contexte: "Confusion entre une brique de sécurité basique et une stratégie de cybersécurité globale.",
        reponses: [
          "L'antivirus protège contre les menaces connues, mais aujourd'hui plus de 60% des attaques utilisent des techniques qui contournent les antivirus classiques (phishing, ingénierie sociale, failles zero-day).",
          "C'est une bonne base, mais la cybersécurité c'est comme une maison : l'antivirus est la serrure de la porte d'entrée. On s'occupe aussi des fenêtres (sauvegardes), de l'alarme (supervision) et de la formation des occupants (vos salariés).",
          "On propose un test d'intrusion léger pour voir concrètement ce que votre antivirus laisse passer. C'est souvent très parlant pour les décideurs."
        ],
        technique: "Métaphore pédagogique + preuve par la démonstration (pentest)"
      },
      {
        id: "cyber-3",
        objection: "Le budget sécurité n'est pas prioritaire cette année.",
        contexte: "Arbitrage budgétaire où la sécurité est vue comme un coût sans retour visible.",
        reponses: [
          "Je comprends l'arbitrage. Sachez qu'une cyberattaque coûte en moyenne plusieurs dizaines de milliers d'euros à une PME (rançon, perte d'exploitation, remise en état), sans compter l'image de marque. On peut regarder ensemble un plan d'action minimal pour réduire le risque à budget maîtrisé.",
          "On peut prioriser les actions à fort impact et faible coût d'abord (authentification multi-facteurs, sauvegardes externalisées) avant d'investir dans une solution complète.",
          "Est-ce que je peux revenir avec un chiffrage précis de ce que coûterait une interruption de 3 jours de votre activité ? Ça permettra d'arbitrer en connaissance de cause."
        ],
        technique: "Priorisation à budget contraint + quantification du risque"
      },
      {
        id: "cyber-4",
        objection: "Nos salariés sont formés, ils ne cliqueront pas sur un lien piégé.",
        contexte: "Surconfiance dans le facteur humain sans formation formalisée ni testée.",
        reponses: [
          "C'est un excellent point de départ. On propose justement des campagnes de phishing simulé pour mesurer objectivement le taux de clic réel de vos équipes, souvent surprenant même dans les entreprises sensibilisées.",
          "Le phishing d'aujourd'hui est très sophistiqué, avec des emails quasi indiscernables des vrais. Même les équipes IT tombent parfois dans le panneau. La sensibilisation doit être continue, pas ponctuelle.",
          "On peut combiner formation et outils techniques (filtrage email avancé) pour réduire le risque humain sans reposer uniquement sur la vigilance individuelle."
        ],
        technique: "Test objectif (phishing simulé) + double barrière humaine/technique"
      }
    ]
  },
  {
    id: "cloud",
    label: "Cloud / Migration",
    icon: "☁️",
    color: "#0891b2",
    items: [
      {
        id: "cloud-1",
        objection: "On a peur de perdre nos données en migrant vers le cloud.",
        contexte: "Peur du changement et de l'inconnu technique.",
        reponses: [
          "C'est une crainte légitime et fréquente. Notre méthodologie de migration inclut une phase de test en parallèle : vos données restent accessibles sur l'ancien système jusqu'à validation complète du nouveau.",
          "On met en place une sauvegarde complète avant toute opération de migration, avec un point de restauration garanti à chaque étape.",
          "On peut démarrer par une migration pilote sur un périmètre non critique pour vous rassurer avant de basculer l'ensemble du système."
        ],
        technique: "Réassurance méthodologique + démarrage progressif"
      },
      {
        id: "cloud-2",
        objection: "Le cloud coûte plus cher qu'un serveur qu'on possède déjà.",
        contexte: "Comparaison biaisée entre coût d'abonnement visible et coût total de possession (TCO) souvent sous-estimé.",
        reponses: [
          "Sur le papier, oui, mais avez-vous intégré le coût de remplacement du serveur dans 3-4 ans, l'électricité, la climatisation, la maintenance et le risque de panne matérielle ? Le TCO cloud est souvent plus bas sur 5 ans.",
          "Le cloud permet aussi d'ajuster la capacité à la hausse ou à la baisse selon votre activité, ce qu'un serveur physique ne permet pas sans sur-investissement.",
          "On peut faire ensemble un comparatif chiffré sur 5 ans entre votre infrastructure actuelle et une solution cloud, pour objectiver la décision."
        ],
        technique: "Analyse en coût total de possession (TCO)"
      },
      {
        id: "cloud-3",
        objection: "On ne veut pas que nos données soient hébergées à l'étranger.",
        contexte: "Préoccupation liée à la souveraineté des données et au RGPD.",
        reponses: [
          "C'est un point important. Nous travaillons avec des hébergeurs certifiés SecNumCloud / datacenters situés en France ou dans l'Union Européenne, garantissant la conformité RGPD.",
          "On peut vous fournir la localisation exacte des datacenters et les certifications associées (ISO 27001, HDS si besoin) avant toute contractualisation.",
          "La souveraineté des données fait partie des critères qu'on vérifie systématiquement dans le choix des solutions qu'on vous propose."
        ],
        technique: "Réponse factuelle + preuve documentaire (certifications)"
      }
    ]
  },
  {
    id: "backup",
    label: "Sauvegarde / PRA",
    icon: "💾",
    color: "#059669",
    items: [
      {
        id: "backup-1",
        objection: "On fait déjà des sauvegardes nous-mêmes.",
        contexte: "Le prospect pense que l'existence d'une sauvegarde suffit, sans en avoir testé la fiabilité.",
        reponses: [
          "C'est très bien. Une question simple : avez-vous déjà testé une restauration complète pour vérifier que la sauvegarde fonctionne réellement ? Plus de 30% des sauvegardes non testées échouent au moment de la restauration.",
          "Où sont stockées vos sauvegardes ? Si elles sont sur le même site que vos serveurs, un incendie, un vol ou un ransomware peut les détruire en même temps que les données originales.",
          "On propose un audit gratuit de votre stratégie de sauvegarde actuelle pour vérifier qu'elle respecte la règle 3-2-1 (3 copies, 2 supports différents, 1 copie hors site)."
        ],
        technique: "Question de vérification + règle 3-2-1 comme référentiel"
      },
      {
        id: "backup-2",
        objection: "On n'a pas besoin d'un plan de reprise d'activité, on improvisera si ça arrive.",
        contexte: "Sous-estimation du temps de récupération sans plan formalisé.",
        reponses: [
          "Sans plan formalisé, le temps moyen de reprise après un incident majeur peut dépasser plusieurs jours voire semaines. Avec un PRA testé, on parle plutôt de quelques heures.",
          "Improviser dans l'urgence coûte généralement bien plus cher que d'anticiper : décisions précipitées, prestataires en urgence facturés au prix fort, perte de clients pendant l'interruption.",
          "On peut commencer par un PRA simple sur vos systèmes les plus critiques, sans tout couvrir dès le départ."
        ],
        technique: "Comparaison temps de reprise avec/sans plan + démarrage ciblé"
      }
    ]
  },
  {
    id: "general",
    label: "Objections générales",
    icon: "💬",
    color: "#ea580c",
    items: [
      {
        id: "gen-1",
        objection: "Il faut que j'en parle à mon associé / mon supérieur.",
        contexte: "Le prospect n'est peut-être pas le seul décisionnaire, ou utilise cette phrase pour temporiser.",
        reponses: [
          "Bien sûr, c'est normal. Qu'est-ce qui, selon vous, pourrait poser question à votre associé, pour que je puisse anticiper et vous fournir les bons éléments ?",
          "Pas de problème. Est-ce qu'il serait possible d'organiser un court échange à trois pour que je puisse répondre directement à ses questions ?",
          "Je comprends. De votre côté, êtes-vous convaincu par la proposition ? Cela m'aide à savoir si le frein est sur le fond ou sur le processus de décision."
        ],
        technique: "Identification du vrai décideur + test d'adhésion personnelle"
      },
      {
        id: "gen-2",
        objection: "Envoyez-moi une documentation, je regarderai.",
        contexte: "Objection de temporisation fréquente pour clore poliment l'échange sans engagement.",
        reponses: [
          "Avec plaisir, je vous prépare ça. Pendant que j'y suis, quels sont les 2-3 points qui vous intéressent le plus pour que je cible la documentation sur vos priorités ?",
          "Je peux vous l'envoyer, oui. Pour être efficace, quand pensez-vous avoir le temps de la regarder, pour qu'on fixe un point de suite ensemble ?",
          "Je vous envoie la doc, et je vous propose un créneau de 15 minutes dans une semaine pour répondre à vos questions à chaud."
        ],
        technique: "Qualification + prise de rendez-vous de suivi systématique"
      },
      {
        id: "gen-3",
        objection: "Ce n'est pas le bon moment, on verra plus tard.",
        contexte: "Objection de timing, souvent un prétexte masquant un autre frein (budget, priorité, confiance).",
        reponses: [
          "Je comprends. Qu'est-ce qui ferait que ce soit le bon moment ? Un événement particulier, une échéance budgétaire ?",
          "D'accord. Sachant que les projets IT prennent souvent plus de temps que prévu à démarrer, anticiper maintenant vous permettrait d'être prêt au bon moment plutôt que de subir l'urgence.",
          "Est-ce que le sujet lui-même vous semble pertinent, ou est-ce vraiment une question de timing ? Cela m'aide à comprendre où on en est."
        ],
        technique: "Creuser le vrai motif derrière le prétexte du timing"
      },
      {
        id: "gen-4",
        objection: "C'est trop cher par rapport à la concurrence.",
        contexte: "Comparaison de prix sans comparaison de valeur ou de périmètre de prestation.",
        reponses: [
          "Je comprends que le prix soit un critère important. Puis-je vous demander ce qui est inclus dans l'offre concurrente, pour être sûr qu'on compare des périmètres équivalents ?",
          "Notre tarif inclut [SLA / astreinte / supervision proactive]. Est-ce que l'offre à laquelle vous comparez propose les mêmes garanties ?",
          "Le prix le plus bas n'est pas toujours le coût le plus bas sur la durée, notamment si le niveau de service ou la réactivité ne sont pas au rendez-vous. Voulez-vous qu'on regarde ensemble ce qui justifie l'écart ?"
        ],
        technique: "Comparaison de valeur (pas seulement de prix) + mise en avant des garanties"
      },
      {
        id: "gen-5",
        objection: "On n'a pas confiance, on ne vous connaît pas.",
        contexte: "Manque de preuve sociale ou de réassurance sur la crédibilité du prestataire.",
        reponses: [
          "C'est légitime, la confiance se construit. Je peux vous mettre en relation avec 2-3 clients actuels dans votre secteur pour qu'ils vous parlent de leur expérience.",
          "On peut démarrer par une prestation courte et à faible engagement (audit, diagnostic) pour que vous puissiez évaluer notre façon de travailler avant un engagement plus large.",
          "Voici nos certifications et références clients. N'hésitez pas à les vérifier directement, c'est important que vous soyez serein sur ce choix."
        ],
        technique: "Preuve sociale (références clients) + engagement progressif"
      },
      {
        id: "gen-6",
        objection: "On a été déçu par un prestataire IT par le passé.",
        contexte: "Expérience négative antérieure créant une méfiance généralisée envers le secteur.",
        reponses: [
          "Je suis désolé de l'entendre, c'est malheureusement fréquent. Qu'est-ce qui s'est mal passé exactement ? Cela m'aide à vous montrer concrètement ce qu'on fait différemment.",
          "On peut mettre en place des indicateurs de suivi transparents (temps de réponse, taux de résolution) dès le départ pour objectiver la qualité de service, plutôt que de vous demander de nous faire confiance sur parole.",
          "Beaucoup de nos clients actuels sont d'anciens déçus d'un autre prestataire. La transparence contractuelle et le reporting régulier font souvent la différence."
        ],
        technique: "Empathie + preuve par les indicateurs et la transparence"
      }
    ]
  }
];
