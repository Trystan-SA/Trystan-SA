// French copy for the chrome, the home page and the about page. Keys missing
// here fall back to English (see lib/i18n.js): the handbook is English-only.

export default {
  nav: {
    offers: 'Offres',
    skills: 'Skills',
    articles: 'Articles',
    about: 'À propos',
    book: 'Réserver 30 minutes',
    menu: 'Menu',
    langLabel: 'Langue',
    available: 'Disponible dès maintenant',
  },
  brand: {
    tagline: 'AI Product engineer',
  },
  contact: {
    mailSubject: 'Freelance : échange de 30 minutes',
  },
  footer: {
    tagline: "Product engineer freelance basé à Bordeaux. Je travaille à distance partout en Europe.",
    siteLabel: 'Site',
    handbookLabel: 'Handbook',
    contactLabel: 'Contact',
    repo: 'Repository des skills ↗',
    email: 'E-mail',
    licenses: 'Textes sous licence CC-BY 4.0, skills sous licence MIT.',
  },
  home: {
    seoTitle: 'Software factory : vos tickets livrés par des agents IA',
    seoDescription:
      "J'installe des software factories : votre équipe écrit les tickets, des agents IA les codent, les relisent et les testent, et un développeur en reste garant. Pour lancer un produit, rénover un legacy ou équiper votre équipe.",
    titleStart: 'Des software factories qui ',
    titleAccent: 'livrent vos tickets.',
    lede: "Une pipeline complète pour accélérer votre développement : des agents IA spécifient, codent, relisent et testent chaque ticket, jusqu'au staging.",
    secondaryBtn: 'Voir les trois offres',
    factory: {
      label:
        "Schéma animé de la software factory, vue comme une ligne de production horizontale. Les tickets entrent par la gauche, écrits par l'équipe produit ou récupérés par des hooks dans le backlog, les comptes rendus de réunion, les tickets utilisateurs et les erreurs Sentry. Ils traversent cinq postes : review du ticket, code, review (lint, tests, CI, qualité du code et review de code par un agent IA, en parallèle), QA par IA sur un environnement de preview, puis staging. Un ticket trop vague est renvoyé au backlog par la review du ticket. À chaque poste, un ticket peut monter vers une personne qui tranche : un PO ou PM à la review du ticket, un développeur aux postes suivants, un QA à la livraison. La review et la QA peuvent renvoyer un ticket vers le développement ou vers le produit. Les tickets terminés arrivent à droite, prêts à être mergés.",
      ready: 'Prêts à merger',
      byHand: 'À la main',
      byHook: 'Par hooks',
      sources: {
        you: { name: 'Équipe produit', tag: 'Produit' },
        backlog: { name: 'Backlog', tag: 'Backlog' },
        meeting: { name: 'Comptes rendus', tag: 'Réunion' },
        support: { name: 'Tickets', tag: 'Support' },
        sentry: { name: 'Erreurs Sentry', tag: 'Sentry' },
      },
      stations: [
        { name: 'Review du ticket', sub: '' },
        { name: 'Code', sub: '' },
        { name: 'Review', sub: '' },
        { name: 'QA par IA', sub: '' },
        { name: 'Staging', sub: 'prêt à merger' },
      ],
      roles: ['PO / PM', 'Dev', 'Dev', 'Dev', 'QA'],
      checks: {
        0: ['Besoin produit', 'Specs', "Critères d'acceptation"],
        2: ['Lint', 'Tests', 'CI', 'Qualité du code', 'Review IA Fable', 'Review IA Astra', 'Review IA Carbon'],
        3: ['UI', 'UI mobile', 'UX', 'Parcours utilisateur'],
        4: ["Action : notifier l'utilisateur"],
      },
      author: { role: 'PO / PM', write: 'rédige le ticket…', done: 'ticket créé' },
      human: { arrive: 'arrive', think: 'réfléchit…', done: 'a répondu' },
      notes: {
        backlog: 'trop vague : retour au backlog',
        ciDev: 'CI en échec : retour au dev',
        reviewDev: 'review de code refusée : retour au dev',
        qaDev: 'QA en échec : retour au dev',
        qaProduct: 'QA : cas non prévu, retour au produit',
      },
    },
    usecases: {
      title: "Ce qu'une factory rend possible",
      launch: {
        title: "Faire évoluer le produit sans attendre un sprint",
        text: "Vous êtes PO, PM ou CEO : vous pouvez enfin shipper. Vous écrivez le ticket, des agents IA le codent, le relisent et le testent, vos développeurs gardent la main sur l'architecture, le cloud et la qualité.",
        steps: [
          "Vous décrivez le changement dans un ticket, avec vos mots.",
          "Il est spécifié, codé, relu et testé, puis arrive sur une preview.",
          "Vous poussez le changement sur le staging, et l’équipe dev valide la mise en production.",
        ],
        fig: {
          label: "Schéma animé d'un changement en trois colonnes. À gauche, un PO ou un CEO écrit avec ses mots un bouton d'export sur la page des rapports. Au milieu, la factory spécifie le ticket, le code, le fait relire par une IA, qui scanne le code, et le teste : un curseur IA clique sur le nouveau bouton. À droite, la preview de la page des rapports montre le nouveau bouton, prêt à être approuvé. Il passe ensuite sur le staging, où un développeur le vérifie avant la mise en production.",
          requestTitle: "Demande",
          by: 'PO ou CEO',
          request: "« Ajoute un bouton d’export aux rapports. »",
          factory: "La factory",
          checks: ["Spec du ticket", "Code", "Review IA", "Tests"],
          preview: "Preview",
          page: "Rapports",
          button: "Exporter",
          approve: "Approuver",
          approved: "Approuvé",
          release: ['Staging', 'Check développeur', 'Production'],
        },
      },
      legacy: {
        title: "Nettoyer ou réécrire votre legacy, sans arrêter les nouveautés",
        text: "Votre code est devenu risqué à modifier, et son nettoyage est toujours repoussé. Avec le loop engineering, des agents travaillent en boucle jusqu'à atteindre l'objectif fixé, qu'il s'agisse de le refactorer ou de tout réécrire dans un autre langage.",
        steps: [
          "Des tests enregistrent ce que fait le code aujourd'hui.",
          "Des agents le réécrivent par petits morceaux, dans le même langage ou un nouveau, et recommencent tant que les mêmes tests ne passent pas.",
          "L'équipe dev valide chaque morceau, pendant que les features continuent de sortir.",
        ],
        fig: {
          label: "Fenêtre de code animée : une fonction PHP legacy qui calcule le total d'une facture est réécrite ligne par ligne en TypeScript. Les trois mêmes tests, au vert sur la version PHP, passent ensuite sur la version TypeScript, et l'équipe dev valide.",
          testsTitle: "Mêmes tests",
          tests: ["Le total inclut la TVA", "Les cadeaux sont gratuits", "Une facture vide vaut 0"],
          validate: "En attente de validation dev",
          validated: "Validé par l'équipe dev",
        },
        industry: {
          title: 'Bun, réécrit de Zig vers Rust',
          figure: '11 jours',
          result: 'pour porter 535 000 lignes.',
          text: 'Des agents Claude ont travaillé en boucle : un écrit, deux relisent, un corrige, jusqu’à ce que toute la suite de tests passe. Un humain surveillait et corrigeait les boucles.',
          link: 'Lire le récit de l’équipe Bun',
        },
        story: {
          title: "Je l'ai vécu chez SoManyWays",
          text: "L'application avait pivoté trois fois en deux ans, le code legacy s'accumulait, et chaque changement amenait son lot d'erreurs 500. Le refactoring était difficile à justifier auprès de la direction.",
          link: 'Lire le récit complet',
          figure: '⅓',
          result: 'du temps : avec des agents IA, nous avons réécrit des pans entiers du code.',
        },
      },
    },
    profile: {
      title: "Mon profil",
      role: "Product engineer freelance · Bordeaux, à distance en Europe",
      text: "Plus de sept ans à construire des SaaS B2B dans l'EdTech et la HRTech. J'utilise l'IA pour livrer plus vite et je crée mes propres software factories.",
    },
    offers: {
      title: 'Trois façons de travailler ensemble',
      work: 'Travaillons ensemble',
      items: [
        {
          tone: 'accent',
          verb: 'Lancer',
          text: "Vous avez une idée de produit ou d'outil interne. Je le construis de zéro avec une factory conçue pour votre projet, puis je vous la laisse : vous faites évoluer le produit en écrivant des tickets.",
          points: [
            'Un produit en ligne, utilisable par vos clients',
            'Le repository et la factory restent sous votre contrôle',
            'Vous testez chaque changement avant sa mise en ligne',
            'Pas de développeur dans votre équipe ? Je reste le garant technique',
          ],
          format: 'Construction du produit et de sa factory',
        },
        {
          tone: 'teal',
          verb: 'Rénover',
          text: "Votre SaaS ralentit sous son legacy. Nous fixons un objectif vérifiable, puis je fais travailler des agents en boucle jusqu'à l'atteindre (loop engineering) : tests, CI/CD, refactoring et infrastructure, sans geler votre roadmap.",
          points: [
            "Diagnostic du repository et de l'infrastructure, avec un plan chiffré",
            'Refactoring livré par étapes, protégé par des tests',
          ],
          format: "Diagnostic, puis remise en ordre du code et de l'infrastructure",
        },
        {
          tone: 'amber',
          verb: 'Équiper',
          text: "Votre équipe dev n'a pas encore tiré parti des agents IA. J'installe la factory sur votre repository et je forme vos développeurs à en être les garants, avec un objectif : doubler vos PR mergées.",
          points: [
            "Diagnostic d'une journée sur votre repository",
            'Pipeline installée : spec, code, contre-review, tests',
            'Équipe formée sur ses propres tickets',
          ],
          format: "Installation de la factory et formation de l'équipe",
        },
      ],
    },
    proof: {
      title: 'Ce qui le prouve',
      stats: {
        stars: 'Étoiles GitHub sur mes projets open source',
        users: "Utilisateurs sur le SaaS dont j'ai porté la technique",
        infra: 'Sur la facture outils et hébergement SaaS de SoManyWays',
      },
      articleLink: 'Article : 8 mois sans écrire une ligne de code',
      aboutLink: 'Mon parcours et mon expérience',
    },
    expertise: {
      title: 'Ce sur quoi repose la factory',
      lede: "Elle repose sur ForgeBox, la software factory open source et auto-hébergée que je développe. Tout est public.",
      openSourceTitle: 'Open source',
      forgebox: {
        name: "ForgeBox",
        text: "Une software factory auto-hébergée pour les organisations, écrite en Rust. Chaque agent tourne dans son propre conteneur.",
        cta: "Voir sur GitHub ↗",
      },
      skills: {
        name: 'Product Engineer Skills',
        unit: 'skills',
        text: "Des skills d'agents qui comptent les clics d'un happy path, testent des flows face à un budget UX, planifient l'adoption et lisent des tests A/B.",
        stars: (n) => `${n} étoiles sur GitHub`,
        cta: 'Parcourir les skills →',
      },
    },
    cta: {
      title: 'Parlons de votre prochaine mise en production',
      text: "30 minutes, sans engagement. Venez avec un ticket ou un backlog, et nous regardons ce que la factory en ferait.",
      linkedin: "M'écrire sur LinkedIn",
    },
  },
  cases: {
    did: "Ce que j'ai fait",
    results: "Résultats",
    link: "Voir le détail",
    article: "Lire le récit de la réécriture",
    items: {
      "SoManyWays": {
        context: "Une plateforme de formation B2B pour plus de 30 000 personnes, dont de grands comptes européens. Reprise en 2021 à une agence web avec un fort legacy, elle est passée du B2C aux RH, puis à l'engagement des managers formés.",
        did: [
          "Repris en 2024 le développement de nouvelles fonctionnalités, puis en 2025 l'ownership complet du projet tech, en solo dev.",
          "Fait pivoter l'application en restant agile.",
          "Refondu la base de données et le cœur de l'application, et refactoré le legacy avec du DDD et du TDD.",
          "Construit des assistants IA qui s'appuient sur le contenu des cours et une aide à la gestion du parcours.",
          "Reconstruit l'infrastructure cloud, mis en place le CI/CD et remplacé des outils no-code (Retool, Typeform) par des applications internes.",
          "Installé des pratiques de développement agentique dans l'équipe.",
        ],
        results: [
          "Facture outils et hébergement réduite de 80 %.",
          "Livraison du code plus rapide grâce à des software factories.",
          "Application passée à l'échelle, d'utilisateurs B2C à de grands comptes B2B, ce qui a poussé la croissance de l'entreprise.",
          "Une application legacy transformée en produit IA.",
        ],
      },
      "Criterium": {
        context: "SaaS AI-native de création de formations, construit autour d'un agent autonome. À partir d'un brief et d'une certification visée, l'agent rédige toute la formation.",
        did: [
          "Un agent qui rédige cours, QCM, devoirs, podcasts et vidéos, et interroge le formateur quand une information manque.",
          "La correction des devoirs, avec review du formateur.",
          "Des réponses instantanées de l'agent IA aux questions des apprenants sur les éléments du cours.",
          "Un moteur RAG sur PgVector, de l'orchestration d'outils et un harness qui contrôle la qualité des productions.",
          "Des équivalents de LangChain, LangGraph et LangSmith réécrits en interne en Go.",
        ],
        results: [
          "500 € de MRR atteints.",
          "Création d'un harness qui a servi de vrais utilisateurs en production.",
          "Produit arrêté en 2026.",
        ],
      },
      "Comptoir Des Rédacteurs": {
        context: "Apport de la tech dans un centre de formation digital nomade : installation d'un LMS et scaling de la prise en charge des apprenants grâce à des outils de gestion internes.",
        did: [
          "Mis en place la plateforme d'apprentissage.",
          "Construit un tableau de bord sur l'API du LMS Moodle.",
          "Intégré ChatGPT aux workflows dès 2023 : correction des devoirs, génération de cours, suivi des apprenants et préparation des audits (GPT, Make).",
          "Rédaction et animation de formations (WordPress, e-commerce).",
          "En 2026, en mission : automatisé avec une factory la production de cours vidéo, les réponses aux apprenants et la correction des devoirs.",
        ],
        results: [
          "Plus de 500 apprenants formés, avec une note de 4,7/5.",
        ],
      },
    },
  },
  about: {
    seoTitle: 'À propos',
    seoDescription:
      'Trystan Sarrade est product engineer freelance à Bordeaux. Sept ans de SaaS B2B, et du code de production écrit par des agents IA depuis octobre 2025.',
    titleStart: 'Je suis Trystan Sarrade, ',
    titleAccent: 'product engineer.',
    lede: "Je suis basé à Bordeaux et je travaille à distance partout en Europe. Cela fait plus de sept ans que je construis des produits SaaS B2B dans l'EdTech et la HRTech. Le français est ma langue maternelle et je travaille en anglais professionnel.",
    missions: {
      title: "Missions freelance",
      items: [
        {
          org: "Éditeur de logiciels",
          role: "Product Builder",
          period: "2026 · 1 mois",
          summary: "Logiciel de software factory et de CI/CD, pour accélérer la livraison de tickets chez les clients.",
          stack: "Electron, React, Railway",
          did: [
            "Conception et développement du produit, en tant que product builder, en lien direct avec le CEO.",
            "Application desktop Electron et React, avec des builds Mac, Linux et Windows.",
            "Animation d'un atelier sur le design avec Claude Code auprès des équipes.",
            "Amélioration des agents IA et des skills utilisés en interne.",
            "Discovery client : appels avec des clients potentiels pour comprendre leur usage du produit et résoudre des problèmes et des erreurs du logiciel.",
          ],
        },
      ],
    },
    experience: {
      title: 'Expérience',
      items: [
        {
          org: 'SoManyWays',
          summary: "J'ai porté la technique d'une plateforme de formation B2B : fonctionnalités IA, refactoring du legacy, CI/CD et cloud.",
          role: 'Senior Fullstack Engineer',
          period: 'avr. 2024 – nov. 2026 · 3 ans',
          stack: "TypeScript, NestJS, Angular, PostgreSQL, AWS, Terraform, Docker",
        },
        {
          org: 'Criterium',
          summary: "SaaS AI-native dans lequel un agent autonome rédige des formations complètes.",
          role: 'Founding Engineer',
          period: '2025 – 2026',
          stack: "Go, Svelte, PostgreSQL, PgVector, Redis, OpenRouter",
        },
        {
          org: 'Comptoir Des Rédacteurs',
          summary: "J'ai mis en place la plateforme d'apprentissage et intégré ChatGPT aux workflows dès 2023.",
          role: 'Fullstack Engineer',
          period: 'janv. 2020 – janv. 2024',
        },
      ],
    },
    openSource: {
      title: 'Open source',
      text: "Je maintiens Product Engineer Skills, un ensemble de skills d'agents open source pour les product engineers, et deux projets en Rust : rproc, un moniteur de processus Linux, et laya-candle, un portage du modèle Laya en Rust pur. Je publie aussi des articles sur ce que j'apprends en construisant des produits SaaS.",
    },
    contact: {
      title: 'Contact',
      role: 'Product engineer · Bordeaux, France',
      text: "L'e-mail est le moyen le plus rapide de me joindre. Prenez 30 minutes avec moi, tout simplement !",
      offers: 'Voir les trois offres →',
    },
  },
};
