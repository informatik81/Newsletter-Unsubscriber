// Fiches produit / argumentaire commercial
// Pour chaque fiche : bénéfices clés, questions de découverte à poser avant le rendez-vous,
// et une grille tarifaire indicative (à personnaliser selon votre propre grille).
// Les tarifs marqués "confiance: verifier" doivent être recontrôlés avant d'être cités à un client.

const PRODUCTS_DB = [
  {
    id: "m365",
    label: "Microsoft 365 Business",
    icon: "📧",
    color: "#2563eb",
    description: "Suite bureautique et collaboration cloud (Word, Excel, Outlook, Teams, OneDrive) avec options de sécurité avancée.",
    benefices: [
      "Travail collaboratif en temps réel sur les documents, accessible depuis n'importe quel appareil",
      "Messagerie professionnelle (Exchange) avec 50 à 100 Go de boîte mail selon le plan",
      "1 To de stockage cloud par utilisateur (OneDrive)",
      "Teams inclus pour la visioconférence et la messagerie d'équipe",
      "Sécurité renforcée et gestion des appareils sur les plans Standard/Premium (Defender, Intune, Entra ID)"
    ],
    questions: [
      "Quelle suite bureautique utilisez-vous actuellement (licences perpétuelles, Google Workspace, autre) ?",
      "Vos équipes travaillent-elles déjà de façon collaborative sur des documents partagés ?",
      "Avez-vous des besoins de sécurité renforcée sur les postes (télétravail, appareils personnels) ?",
      "Combien d'utilisateurs seraient concernés par la migration ?"
    ],
    tarifs: [
      {
        plan: "Microsoft 365 Business Basic",
        prix: "6,50 € HT / utilisateur / mois",
        engagement: "annuel",
        inclus: "Applications Office en ligne uniquement (pas de version bureau installée), Teams, Exchange, 1 To OneDrive",
        confiance: "verifier"
      },
      {
        plan: "Microsoft 365 Apps for Business",
        prix: "11,00 € HT / utilisateur / mois",
        engagement: "annuel",
        inclus: "Applications Office bureau installées (Word, Excel, PowerPoint, Outlook), 1 To OneDrive, sans messagerie Exchange ni Teams",
        confiance: "verifier"
      },
      {
        plan: "Microsoft 365 Business Standard",
        prix: "13,10 € HT / utilisateur / mois",
        engagement: "annuel",
        inclus: "Applications Office bureau + en ligne, Teams, Exchange, 1 To OneDrive",
        confiance: "verifier"
      },
      {
        plan: "Microsoft 365 Business Premium",
        prix: "20,60 € HT / utilisateur / mois",
        engagement: "annuel",
        inclus: "Tout Business Standard + sécurité avancée (Defender for Business), gestion des appareils (Intune), protection des données",
        confiance: "verifier"
      }
    ],
    derniereMiseAJour: "16/07/2026",
    noteFiabilite: "Tarifs collectés par recherche web le 16/07/2026 : les sources consultées se contredisaient sensiblement (certaines antérieures à la hausse du 1er juillet 2026, d'autres mélangeant les offres avec/sans Copilot inclus). Le seul chiffre confirmé de façon cohérente entre plusieurs sources indépendantes est Business Premium à 20,60 € HT. Vérifiez impérativement l'ensemble de ces prix sur votre Partner Center ou la page officielle Microsoft avant de les citer à un client.",
    sources: [
      "https://www.microsoft.com/fr-fr/microsoft-365/business/microsoft-365-plans-and-pricing"
    ]
  },
  {
    id: "msp",
    label: "Infogérance / MSP",
    icon: "🖥️",
    color: "#2563eb",
    description: "Supervision, maintenance et support proactif de l'infrastructure IT du client, en complément ou en remplacement d'une équipe interne.",
    benefices: [
      "Supervision 24/7 des serveurs et postes, détection des pannes avant qu'elles n'impactent l'activité",
      "Support utilisateur réactif (helpdesk) avec engagement de délai de réponse (SLA)",
      "Maintenance préventive : mises à jour, correctifs de sécurité appliqués en continu",
      "Visibilité et reporting réguliers sur l'état du parc informatique",
      "Libère le temps de l'équipe interne pour des projets à valeur ajoutée"
    ],
    questions: [
      "Qui gère aujourd'hui les incidents informatiques en dehors des heures de bureau ?",
      "Combien de temps votre équipe passe-t-elle sur de la maintenance corrective par semaine ?",
      "Avez-vous déjà eu un incident bloquant lié à l'informatique (panne serveur, poste HS, etc.) ?",
      "Combien de postes et serveurs composent votre parc actuel ?"
    ],
    tarifs: [
      {
        plan: "Forfait à personnaliser",
        prix: "À définir selon votre grille tarifaire",
        engagement: "",
        inclus: "Complétez cette fiche avec vos propres forfaits (ex : par poste/mois, par serveur/mois)",
        confiance: "aCompleter"
      }
    ],
    derniereMiseAJour: "",
    noteFiabilite: "Grille tarifaire propre à votre entreprise : à compléter dans products.js.",
    sources: []
  },
  {
    id: "rgpd",
    label: "RGPD / Conformité",
    icon: "🔐",
    color: "#7c3aed",
    description: "Accompagnement à la mise en conformité RGPD : audit, registre des traitements, procédures, sensibilisation.",
    benefices: [
      "Réduction du risque de sanction CNIL et de contentieux (salariés, clients)",
      "Registre des traitements et procédures documentées, clé en main",
      "Sécurisation technique des données personnelles (chiffrement, gestion des accès)",
      "Argument commercial dans les appels d'offres exigeant une preuve de conformité",
      "Accompagnement priorisé : on traite d'abord les risques majeurs"
    ],
    questions: [
      "Avez-vous déjà un registre des traitements de données personnelles à jour ?",
      "Qui est désigné comme référent RGPD ou DPO dans votre structure ?",
      "Avez-vous déjà eu une demande d'un salarié ou client concernant ses données personnelles ?",
      "Répondez-vous à des appels d'offres exigeant une preuve de conformité RGPD ?"
    ],
    tarifs: [
      {
        plan: "Forfait à personnaliser",
        prix: "À définir selon votre grille tarifaire",
        engagement: "",
        inclus: "Complétez cette fiche avec vos propres forfaits (ex : audit initial, accompagnement mensuel)",
        confiance: "aCompleter"
      }
    ],
    derniereMiseAJour: "",
    noteFiabilite: "Grille tarifaire propre à votre entreprise : à compléter dans products.js.",
    sources: []
  },
  {
    id: "cyber",
    label: "Cybersécurité",
    icon: "🛡️",
    color: "#dc2626",
    description: "Protection contre les menaces (ransomware, phishing) : antivirus avancé, filtrage email, tests d'intrusion, sensibilisation des équipes.",
    benefices: [
      "Réduction du risque de ransomware, première cause d'arrêt d'activité pour les PME",
      "Détection et blocage des menaces qui contournent l'antivirus classique",
      "Campagnes de phishing simulé pour mesurer et réduire le risque humain",
      "Conformité renforcée avec les exigences clients/partenaires en matière de sécurité",
      "Plan d'action priorisé à budget maîtrisé, pas de tout ou rien"
    ],
    questions: [
      "Quelle protection avez-vous actuellement en place (antivirus, pare-feu, filtrage email) ?",
      "Vos équipes ont-elles déjà été sensibilisées au phishing, et depuis combien de temps ?",
      "Que se passerait-il pour votre activité en cas de blocage de vos systèmes pendant 3 jours ?",
      "Avez-vous des exigences de sécurité imposées par vos clients ou partenaires ?"
    ],
    tarifs: [
      {
        plan: "Forfait à personnaliser",
        prix: "À définir selon votre grille tarifaire",
        engagement: "",
        inclus: "Complétez cette fiche avec vos propres forfaits (ex : audit, EDR par poste/mois)",
        confiance: "aCompleter"
      }
    ],
    derniereMiseAJour: "",
    noteFiabilite: "Grille tarifaire propre à votre entreprise : à compléter dans products.js.",
    sources: []
  },
  {
    id: "cloud",
    label: "Cloud / Migration",
    icon: "☁️",
    color: "#0891b2",
    description: "Migration de l'infrastructure on-premise vers le cloud, avec méthodologie sécurisée et hébergement conforme RGPD.",
    benefices: [
      "Réduction du coût total de possession comparé au renouvellement de serveurs physiques",
      "Capacité ajustable à la hausse ou à la baisse selon l'activité",
      "Hébergement en France/UE, conforme RGPD, avec certifications (ISO 27001, SecNumCloud)",
      "Migration progressive et testée, sans interruption d'activité majeure",
      "Accès aux données et applications depuis n'importe où"
    ],
    questions: [
      "Quel est l'âge de vos serveurs actuels, et quand doivent-ils être renouvelés ?",
      "Avez-vous des contraintes de localisation des données (RGPD, secteur réglementé) ?",
      "Vos besoins en capacité varient-ils dans l'année (saisonnalité) ?",
      "Avez-vous déjà exploré une migration cloud, et qu'est-ce qui vous a arrêté ?"
    ],
    tarifs: [
      {
        plan: "Forfait à personnaliser",
        prix: "À définir selon votre grille tarifaire",
        engagement: "",
        inclus: "Complétez cette fiche avec vos propres forfaits (ex : migration + hébergement mensuel)",
        confiance: "aCompleter"
      }
    ],
    derniereMiseAJour: "",
    noteFiabilite: "Grille tarifaire propre à votre entreprise : à compléter dans products.js.",
    sources: []
  },
  {
    id: "backup",
    label: "Sauvegarde / PRA",
    icon: "💾",
    color: "#059669",
    description: "Sauvegarde externalisée et plan de reprise d'activité (PRA) pour garantir la continuité en cas d'incident majeur.",
    benefices: [
      "Sauvegardes testées et vérifiées (règle 3-2-1 : 3 copies, 2 supports, 1 copie hors site)",
      "Plan de reprise d'activité formalisé, réduisant le temps de reprise de plusieurs jours à quelques heures",
      "Protection contre le ransomware, l'incendie, le vol ou la perte de matériel",
      "Restauration testée régulièrement, pas seulement une sauvegarde qui 'existe'",
      "Démarrage possible sur un périmètre restreint (systèmes les plus critiques)"
    ],
    questions: [
      "Avez-vous déjà testé une restauration complète de vos sauvegardes actuelles ?",
      "Où sont physiquement stockées vos sauvegardes (même site que les serveurs ou hors site) ?",
      "Avez-vous un plan formalisé en cas d'incident majeur, ou comptez-vous improviser ?",
      "Quels systèmes seraient les plus critiques à restaurer en priorité ?"
    ],
    tarifs: [
      {
        plan: "Forfait à personnaliser",
        prix: "À définir selon votre grille tarifaire",
        engagement: "",
        inclus: "Complétez cette fiche avec vos propres forfaits (ex : par To sauvegardé/mois)",
        confiance: "aCompleter"
      }
    ],
    derniereMiseAJour: "",
    noteFiabilite: "Grille tarifaire propre à votre entreprise : à compléter dans products.js.",
    sources: []
  }
];
