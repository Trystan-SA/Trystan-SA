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
  },
  brand: {
    tagline: 'AI Product engineer · Expert software factory',
  },
  contact: {
    mailSubject: 'Freelance : échange de 30 minutes',
  },
  footer: {
    tagline: "Product engineer freelance basé à Bordeaux. Je travaille à distance partout en Europe.",
    siteLabel: 'Site',
    handbookLabel: 'Handbook (en anglais)',
    contactLabel: 'Contact',
    repo: 'Repository des skills ↗',
    email: 'E-mail',
    licenses: 'Textes sous licence CC-BY 4.0, skills sous licence MIT.',
  },
  home: {
    seoTitle: 'Product engineer freelance : vos tickets livrés par des agents IA',
    seoDescription:
      "Je construis des produits SaaS avec ma software factory : des agents IA écrivent, relisent et testent chaque ticket selon des standards de qualité élevés, et je garde la main sur la décision produit, la review UX et la QA.",
    titleStart: 'Les agents livrent vos tickets. ',
    titleAccent: 'Vous décidez.',
    lede: "Je construis des software factories : des agents IA écrivent, relisent et testent chaque ticket, et votre backlog arrive en production en une journée.",
    secondaryBtn: 'Voir les deux offres',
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
        support: { name: 'Tickets utilisateurs', tag: 'Support' },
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
    offers: {
      title: 'Deux façons de travailler ensemble',
      formatLabel: 'Format',
      rate: {
        amount: '500 €',
        label: 'TJM, par jour',
        text: "Un tarif indicatif, facturé au nombre de jours. Réservez un appel pour obtenir un devis adapté à vos besoins.",
      },
      items: [
        {
          tone: 'accent',
          verb: 'Construire',
          text: "Vous avez un produit ou un outil interne à lancer. Nous construisons la feature ensemble, ou je pars de votre brief pour la livrer, avec une software factory conçue pour votre projet.",
          points: [
            'Vos nouvelles features livrées dès cette semaine',
            'Chaque modification relue par trois modèles différents : Fable 5.2, Astra et Carbon',
            'Votre équipe garde la main sur les décisions produit',
          ],
          format: 'Mission sur votre backlog, facturée à la journée',
        },
        {
          tone: 'teal',
          verb: 'Accélérer',
          text: "Votre équipe dev n'a pas encore tiré parti des agents IA. J'installe la pipeline sur votre repository et je forme l'équipe à la piloter, avec un objectif : doubler vos PR mergées.",
          points: [
            "Diagnostic d'une journée sur votre repository",
            'Pipeline installée : spec, code, contre-review, tests',
            'Équipe formée sur ses propres tickets',
          ],
          format: 'Formation et construction de votre software factory interne',
        },
      ],
    },
    control: {
      title: "L'humain garde la main, sans ralentir le rythme",
      lede: "Quand le code s'écrit aussi vite, ce sont les étapes humaines qui bloquent. Je les mets en place pour qu'elles prennent des minutes, pas des jours.",
      items: [
        { icon: 'target', tone: 'accent', title: 'Décisions produit', text: "Mes Product Engineer Skills open source comptent les clics, mesurent l'adoption et lisent les tests A/B. Vous tranchez sur des faits, en quelques minutes.", link: 'Voir les skills de product engineering →' },
        { icon: 'cursor', tone: 'pink', title: 'Review UX', text: "Chaque ticket arrive avec son environnement de preview. Une personne parcourt chaque flow en un clic." },
        { icon: 'check', tone: 'teal', title: 'QA', text: "Un agent teste d'abord et rend compte. Une personne juge si la fonctionnalité est bonne, puis décide de merger." },
      ],
    },
    proof: {
      title: 'Ce qui le prouve',
      stats: {
        stars: 'Étoiles GitHub sur les skills open source',
        users: "Utilisateurs sur le SaaS dont j'ai porté la technique",
        infra: "Coûts d'infrastructure sur cette plateforme",
        training: "Note donnée par plus de 500 apprenants que j'ai formés",
      },
      articleLink: 'Article : 8 mois sans écrire une ligne de code (en anglais)',
      aboutLink: 'Mon parcours et mon expérience',
    },
    expertise: {
      title: 'Ce sur quoi repose la factory',
      lede: "Elle s'appuie sur des skills open source que je maintiens et sur des pratiques dont je parle dans mes articles. Tout est public.",
      openSourceTitle: 'Open source',
      skills: {
        name: 'Product Engineer Skills',
        license: 'MIT',
        unit: 'skills',
        text: "Des skills d'agents qui comptent les clics d'un happy path, testent des flows face à un budget UX, planifient l'adoption et lisent des tests A/B.",
        stars: (n) => `${n} étoiles sur GitHub`,
        cta: 'Parcourir les skills (en anglais) →',
      },
      rproc: {
        name: 'rproc',
        tag: 'Rust · Slint',
        text: "Un moniteur de processus Linux, inspiré du Gestionnaire des tâches de Windows 11.",
        cta: 'Voir sur GitHub ↗',
      },
      laya: {
        name: 'laya-candle',
        tag: 'Rust',
        text: 'Un portage du modèle Laya en Rust pur, exécuté en local.',
        cta: 'Voir sur GitHub ↗',
      },
      notesTitle: 'Articles (en anglais)',
      notesAll: (n) => `Tous les articles (${n}) →`,
    },
    regie: 'Disponible aussi en mission longue comme développeur fullstack senior (TypeScript, Angular, NestJS).',
    cta: {
      title: 'Parlons de votre prochaine mise en production',
      text: "30 minutes, sans engagement. Venez avec un ticket ou un backlog, et nous regardons ce que la factory en ferait.",
      linkedin: "M'écrire sur LinkedIn",
    },
  },
  about: {
    seoTitle: 'À propos',
    seoDescription:
      'Trystan Sarrade est product engineer freelance à Bordeaux. Sept ans de SaaS B2B, et du code de production écrit par des agents IA depuis octobre 2025.',
    titleStart: 'Je suis Trystan Sarrade, ',
    titleAccent: 'product engineer.',
    lede: "Je suis basé à Bordeaux et je travaille à distance partout en Europe. Cela fait plus de sept ans que je construis des produits SaaS B2B dans l'EdTech et la HRTech. Le français est ma langue maternelle et je travaille en anglais professionnel.",
    how: {
      title: 'Ma façon de travailler',
      lead: "Depuis octobre 2025, j'écris l'essentiel de mon code de production avec des agents IA.",
      paragraphs: [
        "J'ai construit une software factory autour de cela. Pour chaque ticket, des agents rédigent la spec et écrivent le code, un second modèle le relit, et le lint, les tests et l'analyse statique tournent jusqu'à ce que tout passe.",
        "Les software factories sont en train de devenir la next big thing du développement logiciel, et la méthode dépasse le code : les mêmes workflows s'automatisent côté sales, marketing, écriture, montage vidéo et création d'assets graphiques.",
        "C'est la brique qui manquait : l'humain reste dans la boucle de contrôle, sur les décisions produit, la review UX et la QA, et l'IA fait ce qu'elle fait le mieux, aller vite.",
      ],
    },
    experience: {
      title: 'Expérience',
      items: [
        {
          org: 'SoManyWays',
          role: 'Senior Fullstack Engineer',
          period: 'avr. 2024 – nov. 2026',
          text: "J'ai porté les décisions techniques d'une plateforme de formation B2B utilisée par **plus de 30 000 personnes**, dont de grands comptes européens de la finance, de l'assurance et de l'énergie, et transformé une application legacy en produit IA. J'ai construit les fonctionnalités IA qui accompagnent les apprenants dans leur formation : des assistants qui s'appuient sur le contenu de leurs cours (RAG, LangChain, OpenRouter) et une aide à la gestion de leur parcours. J'ai aussi installé des **pratiques de développement agentique** dans l'équipe. Côté ingénierie, j'ai refactoré du code legacy avec du DDD et du TDD, mis en place le CI/CD, remplacé des outils no-code (Retool, Typeform) par des applications internes et reconstruit l'infrastructure cloud, ce qui a **réduit les coûts d'infrastructure de 80 %**.",
          stack: "TypeScript, NestJS, Angular, PostgreSQL, AWS, Terraform, Docker, RAG, LangChain, OpenRouter",
        },
        {
          org: 'Criterium',
          role: 'Founding Engineer',
          period: '2025 – 2026',
          text: "Un **SaaS AI-native** de création de formations, construit autour d'un agent autonome. À partir d'un brief et d'une certification visée, l'agent rédige toute la formation : cours, QCM, devoirs, podcasts et vidéos. Quand il lui manque une information, il pose la question au formateur. Il corrige les devoirs des apprenants et demande une review au formateur, et les apprenants peuvent lui poser des questions sur le cours et recevoir des réponses claires. Sous le capot : un moteur RAG sur PgVector qui répond en moins d'une seconde, de l'orchestration d'outils et un harness qui contrôle la qualité de ce que l'agent produit. Il a atteint **500 € de MRR**. Je l'ai arrêté en 2026.",
          stack: "Go, Svelte, PostgreSQL, PgVector, Redis, OpenRouter",
        },
        {
          org: 'Comptoir Des Rédacteurs',
          role: 'Fullstack Engineer',
          period: 'janv. 2020 – janv. 2024',
          text: "J'ai construit la plateforme interne d'exploitation (gestion des formateurs, réservations, conformité Qualiopi) et un tableau de bord sur l'API du LMS Moodle. Dès 2023, j'ai intégré ChatGPT aux workflows : correction des devoirs des apprenants, génération de contenu de cours, suivi des apprenants et préparation des audits Qualiopi (GPT, Make). J'ai créé des formations suivies par **plus de 500 apprenants, notées 4,7/5**.",
        },
      ],
    },
    openSource: {
      title: 'Open source',
      text: "Je maintiens Product Engineer Skills, un ensemble de skills d'agents open source pour les product engineers, et deux projets en Rust : rproc, un moniteur de processus Linux, et laya-candle, un portage du modèle Laya en Rust pur. Je publie aussi des articles (en anglais) sur ce que j'apprends en construisant des produits SaaS.",
    },
    contact: {
      title: 'Contact',
      role: 'Product engineer · Bordeaux, France',
      text: "L'e-mail est le moyen le plus rapide de me joindre. Un premier échange dure 30 minutes et ne vous engage à rien.",
      offers: 'Voir les deux offres →',
    },
  },
};
