import { Content, Language } from './types';

// --- English Content (International Legal Standard) ---
const englishContent: Content = {
  meta: { title: "Justice for Al-Dihani", slogan: "Voice of Justice", dir: 'ltr' },
  landing: {
    intro: "From the beating heart of the desert, forged in suffering, we, the Al-Dihani family, reach out to you. Surrounded by the darkness of enforced disappearance and the chains of arbitrary detention, they failed to imprison our dreams. This platform is the voice of justice when silence falls. Our weapon is the word, our shield is international law, and our goal is a just peace. Here is our story, here our pulse continues... steadfast until the dawn of freedom.",
    slogan: "We hold to the truth, reject revenge, and believe peaceful civil struggle is the path to justice.",
    buttons: { story: "The Narrative", tent: "Al-Dihani Tent", campaign: "Advocacy", contact: "Secure Contact" },
    counters: { days: "Days in Arbitrary Detention", supporters: "Global Advocates", volunteers: "Volunteers" }
  },
  footer: {
    privacy: "Privacy Policy: Data is stored on secure servers compliant with GDPR. We do not share data with third parties.",
    legal: "Disclaimer: This is an independent peaceful civil initiative based on the Universal Declaration of Human Rights."
  },
  story: {
    back: "Back Home",
    hero: {
      title: "From the depths of the desert.. A tent's message unbowed by the wind",
      text: "In the name of the Al-Dihani family... to the free conscience of the world. We write not with ink, but with the pulse of a life suspended in waiting."
    },
    manifesto: {
      title: "We are not superheroes.. We are rights holders",
      text: "We never sought heroism, nor did we choose this harsh path. We were forced into a battle for existence when the most basic right—the right to know the fate of a loved one—was stolen from us. Our story is not just about detention; it is about a family that decided to turn pain into a civilized voice that echoes with peace and freedom, challenging the policy of oblivion."
    },
    brothers: {
      title: "Scars in Memory.. and Arms Building Hope",
      items: [
        { name: "Mohamed Al-Dihani", role: "The Living Witness", img: "/mohamed.jpg", desc: "He carried the burden of the first disappearance, paving the way for the truth to be told despite the systemic risks." },
        { name: "Ibrahim Al-Dihani", role: "Eye of Truth", desc: "He documents every violation with forensic precision, ensuring that history records what they try to erase." },
        { name: "Hamid Al-Dihani", role: "Mind of the Tent", desc: "The strategic voice managing the crisis with wisdom, believing that international law is stronger than oppression." }
      ]
    },
    mustafa: {
      title: "Mustafa",
      subtitle: "The Open Wound",
      text: "And today, our eyes turn to Mustafa. He who paid the price for his peaceful activism. His arbitrary detention is not just an attack on an individual, but an attempt to silence an entire family. He remains the compass of our struggle and the title of our steadfastness against socio-political marginalization."
    },
    cta: {
      title: "Be the Echo of Our Voice",
      text: "We do not write to you begging for sympathy, but calling for solidarity based on shared human values. Your voice makes our voice heard.",
      actions: { advocacy: "Advocate", volunteer: "Volunteer", donate: "Support" },
      signature: "The Al-Dihani Family - The Voice of Truth from the Heart of Western Sahara"
    }
  },
  tent: {
    title: "Al-Dihani Tent",
    subtitle: "A space for documentation and living memory",
    back: "Back Home",
    sections: { docs: "Legal Documents & Reports", videos: "Registry of Violations", blog: "Thoughts from the Tent" },
    items: {
      docs: [
        { id: '1', title: 'WGEID Report (UN)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'Urgent Appeal 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'Notarized Family Testimonies', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'Geneva Protest: UNHRC', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'International demand for truth and accountability.' },
         { id: '2', title: 'Mother’s Appeal', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'A plea to the international conscience.' },
      ],
      blog: [
        { id: '1', title: 'When Time Stopped', excerpt: 'The moment of arrest is an open wound...', date: 'March 12, 2024' },
        { id: '2', title: 'Letter to My Brother', excerpt: 'We promise we will not rest until you are free.', date: 'April 05, 2024' },
      ]
    }
  },
  advocacy: {
    back: "Back Home",
    nav: { petition: "Petition", un: "UN Mechanisms", diplomatic: "Diplomatic", support: "Support" },
    petition: {
      title: "Sign for Freedom and Justice for Al-Dihani Family",
      counterLabel: "Verified Signatures",
      form: { 
        name: "Full Name", 
        country: "Country", 
        countries: ["Select Country...", "Western Sahara", "Morocco", "Algeria", "France", "Spain", "USA", "Other"],
        email: "Email Address", 
        agree: "I endorse this urgent appeal", 
        submit: "Sign Petition" 
      }
    },
    unMechanisms: {
      title: "UN Correspondence Campaign",
      copyButton: "Copy Draft",
      items: [
        { id: 'wgad', name: 'WGAD', desc: 'Working Group on Arbitrary Detention.', template: 'To the Working Group on Arbitrary Detention: Regarding the case of Mustafa Al-Dihani...' },
        { id: 'wgeid', name: 'WGEID', desc: 'Working Group on Enforced or Involuntary Disappearances.', template: 'To WGEID: Urgent intervention required...' },
        { id: 'ced', name: 'CED', desc: 'Committee on Enforced Disappearances.', template: 'To CED Secretariat: Reporting a violation of the Convention...' },
        { id: 'torture', name: 'Special Rapporteur on Torture', desc: 'UN Special Procedures.', template: 'To the Special Rapporteur: Allegations of ill-treatment...' }
      ]
    },
    diplomatic: {
      title: "Diplomatic Pressure Campaign",
      columns: [
        { title: 'EU Parliamentarians (MEPs)', button: 'View List', template: 'Dear Member of the European Parliament...' },
        { title: 'Foreign Embassies', button: 'View Missions', template: 'Your Excellency, I write to express concern...' },
        { title: 'Human Rights NGOs', button: 'View Partners', template: 'To our partners in the defense of human rights...' }
      ]
    },
    support: {
      title: "Support the Al-Dihani Family",
      donateBtn: "Donate",
      volunteerBtn: "Volunteer Skills"
    }
  },
  contact: {
    title: "Secure Communication Channels",
    subtitle: "We understand the security risks. We have designed these channels to ensure end-to-end encryption, bypassing surveillance.",
    back: "Back Home",
    methods: {
      signal: { title: "Signal (Recommended)", desc: "End-to-end encrypted calls/messages.", note: "* Enable 'Disappearing Messages'", action: "Copy Number" },
      email: { title: "PGP Encrypted Mail", desc: "For official documentation.", address: "contact@eldihani-justice.org", action: "Copy", openBtn: "Open Mail Client" },
      telegram: { title: "Telegram", desc: "Use 'Secret Chat' mode only.", username: "@JusticeForMustafa", action: "Copy ID" },
      meeting: { title: "Secure Video Conference", desc: "Peer-to-peer via Jitsi (No logs retained).", btn: "Schedule Briefing", note: "* One-time link generated upon confirmation." }
    },
    footer: "No user metadata is stored on this server."
  },
  chatbot: {
    button: "Ask Mustafa",
    title: "Voice of Mustafa (AI)",
    disclaimer: "Answers derived from verified legal documents",
    greeting: "Welcome. I am the digital voice of Mustafa. Ask me about the facts and the law.",
    defaultReply: "I can only answer questions related to the legal and humanitarian context of the case.",
    options: { who: "Who is Mustafa?", legal: "Legal Status?", help: "How to help?", message: "Message to Family" },
    answers: {
      who: "I am a human rights defender and Sahrawi civilian. My detention stems from my peaceful activism.",
      legal: "My case involves 'Arbitrary Detention' and prior 'Enforced Disappearance', violations of the ICCPR.",
      help: "Sign the petition, write to UN mechanisms, and raise awareness.",
      message: "My family remains steadfast. We demand truth, justice, and reparation."
    }
  }
};

// --- French Content (High Context/Legal) ---
const frenchContent: Content = {
  meta: { title: "Justice pour Al-Dihani", slogan: "La Voix de la Justice", dir: 'ltr' },
  landing: {
    intro: "Du cœur battant du désert, forgés dans la souffrance, nous, la famille Al-Dihani, nous adressons à vous. Encerclés par les ténèbres de la disparition forcée et les chaînes de la détention arbitraire, ils n'ont pas réussi à emprisonner nos rêves. Cette plateforme est la voix de la justice quand le silence s'impose. Notre arme est la parole, notre bouclier est le droit international, et notre but est une paix juste. Voici notre histoire, ici notre pouls continue... inébranlables jusqu'à l'aube de la liberté.",
    slogan: "Nous tenons à la vérité, rejetons la vengeance et croyons que la lutte civile pacifique est le chemin vers la justice.",
    buttons: { story: "Le Récit", tent: "La Tente Al-Dihani", campaign: "Plaidoyer", contact: "Contact Sécurisé" },
    counters: { days: "Jours de Détention Arbitraire", supporters: "Défenseurs Mondiaux", volunteers: "Bénévoles" }
  },
  footer: {
    privacy: "Politique de confidentialité : Les données sont stockées sur des serveurs sécurisés conformes au RGPD.",
    legal: "Avis juridique : Il s'agit d'une initiative civile pacifique indépendante fondée sur la Déclaration universelle des droits de l'homme."
  },
  story: {
    back: "Retour à l'accueil",
    hero: {
      title: "Des profondeurs du désert... Le message d'une tente insoumise face au vent",
      text: "Au nom de la famille Al-Dihani... à la conscience libre du monde. Nous n'écrivons pas avec de l'encre, mais avec le pouls d'une vie suspendue dans l'attente."
    },
    manifesto: {
      title: "Nous ne sommes pas des super-héros... Nous sommes des ayants droit",
      text: "Nous n'avons jamais cherché l'héroïsme, ni choisi ce chemin difficile. Nous avons été forcés dans une bataille pour l'existence lorsque le droit le plus fondamental — le droit de connaître le sort d'un être cher — nous a été volé. Notre histoire n'est pas seulement celle d'une détention ; c'est celle d'une famille qui a décidé de transformer la douleur en une voix civilisée qui résonne de paix et de liberté, défiant la politique de l'oubli."
    },
    brothers: {
      title: "Cicatrices dans la mémoire... et bras bâtissant l'espoir",
      items: [
        { name: "Mohamed Al-Dihani", role: "Le Témoin Vivant", img: "/mohamed.jpg", desc: "Il a porté le fardeau de la première disparition, ouvrant la voie à la vérité malgré les risques systémiques." },
        { name: "Ibrahim Al-Dihani", role: "L'Œil de la Vérité", desc: "Il documente chaque violation avec une précision forensique, s'assurant que l'histoire enregistre ce qu'ils tentent d'effacer." },
        { name: "Hamid Al-Dihani", role: "L'Esprit de la Tente", desc: "La voix stratégique gérant la crise avec sagesse, croyant que le droit international est plus fort que l'oppression." }
      ]
    },
    mustafa: {
      title: "Mustafa",
      subtitle: "La Blessure Ouverte",
      text: "Et aujourd'hui, nos yeux se tournent vers Mustafa. Celui qui a payé le prix de son activisme pacifique. Sa détention arbitraire n'est pas seulement une attaque contre un individu, mais une tentative de faire taire une famille entière. Il reste la boussole de notre lutte et le titre de notre fermeté face à la marginalisation socio-politique."
    },
    cta: {
      title: "Soyez l'écho de notre voix",
      text: "Nous ne vous écrivons pas pour mendier de la sympathie, mais pour appeler à la solidarité fondée sur des valeurs humaines partagées.",
      actions: { advocacy: "Plaider", volunteer: "Bénévolat", donate: "Soutenir" },
      signature: "La Famille Al-Dihani - La Voix de la Vérité du Cœur du Sahara Occidental"
    }
  },
  tent: {
    title: "La Tente Al-Dihani",
    subtitle: "Espace de documentation et de mémoire vivante",
    back: "Retour à l'accueil",
    sections: { docs: "Documents Juridiques", videos: "Registre des Violations", blog: "Pensées de la Tente" },
    items: {
      docs: [
        { id: '1', title: 'Rapport GTDFI (ONU)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'Appel Urgent 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'Témoignages notariés', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'Manifestation à Genève : CDH', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'Demande internationale de vérité et de responsabilité.' },
         { id: '2', title: 'Appel de la mère', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'Un plaidoyer pour la conscience internationale.' },
      ],
      blog: [
        { id: '1', title: 'Quand le temps s\'est arrêté', excerpt: 'Le moment de l\'arrestation est une blessure ouverte...', date: '12 Mars 2024' },
        { id: '2', title: 'Lettre à mon frère', excerpt: 'Nous promettons de ne pas nous reposer tant que tu ne seras pas libre.', date: '05 Avril 2024' },
      ]
    }
  },
  advocacy: {
    back: "Retour à l'accueil",
    nav: { petition: "Pétition", un: "Mécanismes ONU", diplomatic: "Diplomatie", support: "Soutien" },
    petition: {
      title: "Signez pour la Liberté et la Justice",
      counterLabel: "Signatures Vérifiées",
      form: { 
        name: "Nom Complet", 
        country: "Pays", 
        countries: ["Choisir Pays...", "Sahara Occidental", "Maroc", "Algérie", "France", "Espagne", "Autre"],
        email: "Adresse Email", 
        agree: "Je soutiens cet appel urgent", 
        submit: "Signer la Pétition" 
      }
    },
    unMechanisms: {
      title: "Campagne de Correspondance ONU",
      copyButton: "Copier le Modèle",
      items: [
        { id: 'wgad', name: 'GTDA', desc: 'Groupe de travail sur la détention arbitraire.', template: 'Au Groupe de travail sur la détention arbitraire : Concernant le cas de Mustafa Al-Dihani...' },
        { id: 'wgeid', name: 'GTDFI', desc: 'Groupe de travail sur les disparitions forcées ou involontaires.', template: 'Au GTDFI : Intervention urgente requise...' },
        { id: 'ced', name: 'CED', desc: 'Comité des disparitions forcées.', template: 'Au Secrétariat du CED : Signalement d\'une violation de la Convention...' },
        { id: 'torture', name: 'Rapporteur Spécial', desc: 'Procédures spéciales de l\'ONU.', template: 'Au Rapporteur spécial sur la torture : Allégations de mauvais traitements...' }
      ]
    },
    diplomatic: {
      title: "Pression Diplomatique",
      columns: [
        { title: 'Parlementaires Européens (MEPs)', button: 'Voir la liste', template: 'Cher Membre du Parlement Européen...' },
        { title: 'Ambassades Étrangères', button: 'Voir les Missions', template: 'Votre Excellence, je vous écris pour exprimer ma préoccupation...' },
        { title: 'ONGs Droits de l\'Homme', button: 'Voir Partenaires', template: 'À nos partenaires dans la défense des droits humains...' }
      ]
    },
    support: {
      title: "Soutenir la Famille Al-Dihani",
      donateBtn: "Faire un don",
      volunteerBtn: "Bénévolat de compétences"
    }
  },
  contact: {
    title: "Canaux de Communication Sécurisés",
    subtitle: "Nous comprenons les risques de sécurité. Nous avons conçu ces canaux pour assurer un chiffrement de bout en bout.",
    back: "Retour",
    methods: {
      signal: { title: "Signal (Recommandé)", desc: "Appels/Messages chiffrés.", note: "* Activer 'Messages éphémères'", action: "Copier Numéro" },
      email: { title: "Email Chiffré PGP", desc: "Pour la documentation officielle.", address: "contact@eldihani-justice.org", action: "Copier", openBtn: "Ouvrir Client Mail" },
      telegram: { title: "Telegram", desc: "Utiliser 'Échange secret' uniquement.", username: "@JusticeForMustafa", action: "Copier ID" },
      meeting: { title: "Vidéoconférence Sécurisée", desc: "Peer-to-peer via Jitsi (Aucun log conservé).", btn: "Planifier un Briefing", note: "* Lien unique généré après confirmation." }
    },
    footer: "Aucune métadonnée utilisateur n'est stockée sur ce serveur."
  },
  chatbot: {
    button: "Demander à Mustafa",
    title: "Voix de Mustafa (IA)",
    disclaimer: "Réponses basées sur des documents juridiques vérifiés",
    greeting: "Bienvenue. Je suis la voix numérique de Mustafa. Interrogez-moi sur les faits et le droit.",
    defaultReply: "Je ne peux répondre qu'aux questions liées au contexte juridique et humanitaire de l'affaire.",
    options: { who: "Qui est Mustafa ?", legal: "Statut Juridique ?", help: "Comment aider ?", message: "Message à la famille" },
    answers: {
      who: "Je suis un défenseur des droits humains et civil sahraoui. Ma détention découle de mon activisme pacifique.",
      legal: "Mon cas implique une 'Détention Arbitraire' et une 'Disparition Forcée', violations du PIDCP.",
      help: "Signez la pétition, écrivez aux mécanismes de l'ONU et sensibilisez l'opinion.",
      message: "Ma famille reste inébranlable. Nous demandons vérité, justice et réparation."
    }
  }
};

// --- Spanish Content (High Context/Legal) ---
const spanishContent: Content = {
  meta: { title: "Justicia para Al-Dihani", slogan: "La Voz de la Justicia", dir: 'ltr' },
  landing: {
    intro: "Desde el corazón palpitante del desierto, forjados en el sufrimiento, nosotros, la familia Al-Dihani, nos dirigimos a ustedes. Rodeados por la oscuridad de la desaparición forzada y las cadenas de la detención arbitraria, no lograron encarcelar nuestros sueños. Esta plataforma es la voz de la justicia cuando cae el silencio. Nuestra arma es la palabra, nuestro escudo es el derecho internacional y nuestro objetivo es una paz justa. Aquí está nuestra historia, aquí nuestro pulso continúa... firmes hasta el amanecer de la libertad.",
    slogan: "Nos aferramos a la verdad, rechazamos la venganza y creemos que la lucha civil pacífica es el camino hacia la justicia.",
    buttons: { story: "La Narrativa", tent: "La Jaima Al-Dihani", campaign: "Incidencia", contact: "Contacto Seguro" },
    counters: { days: "Días de Detención Arbitraria", supporters: "Defensores Globales", volunteers: "Voluntarios" }
  },
  footer: {
    privacy: "Política de Privacidad: Los datos se almacenan en servidores seguros compatibles con GDPR.",
    legal: "Aviso Legal: Esta es una iniciativa civil pacífica independiente basada en la Declaración Universal de Derechos Humanos."
  },
  story: {
    back: "Volver al Inicio",
    hero: {
      title: "Desde las profundidades del desierto... El mensaje de una jaima que no se doblega ante el viento",
      text: "En nombre de la familia Al-Dihani... a la conciencia libre del mundo. No escribimos con tinta, sino con el pulso de una vida suspendida en la espera."
    },
    manifesto: {
      title: "No somos superhéroes... Somos titulares de derechos",
      text: "Nunca buscamos el heroísmo, ni elegimos este camino difícil. Nos vimos forzados a una batalla por la existencia cuando se nos robó el derecho más básico: el derecho a conocer el destino de un ser querido. Nuestra historia no es solo sobre la detención; es sobre una familia que decidió transformar el dolor en una voz civilizada que resuena con paz y libertad, desafiando la política del olvido."
    },
    brothers: {
      title: "Cicatrices en la memoria... y brazos construyendo esperanza",
      items: [
        { name: "Mohamed Al-Dihani", role: "El Testigo Vivo", img: "/mohamed.jpg", desc: "Cargó con el peso de la primera desaparición, allanando el camino para que la verdad fuera contada a pesar de los riesgos sistémicos." },
        { name: "Ibrahim Al-Dihani", role: "El Ojo de la Verdad", desc: "Documenta cada violación con precisión forense, asegurando que la historia registre lo que intentan borrar." },
        { name: "Hamid Al-Dihani", role: "La Mente de la Jaima", desc: "La voz estratégica que gestiona la crisis con sabiduría, creyendo que el derecho internacional es más fuerte que la opresión." }
      ]
    },
    mustafa: {
      title: "Mustafa",
      subtitle: "La Herida Abierta",
      text: "Y hoy, nuestros ojos se vuelven hacia Mustafa. Aquel que pagó el precio de su activismo pacífico. Su detención arbitraria no es solo un ataque contra un individuo, sino un intento de silenciar a toda una familia. Él sigue siendo la brújula de nuestra lucha y el título de nuestra firmeza contra la marginación sociopolítica."
    },
    cta: {
      title: "Sean el eco de nuestra voz",
      text: "No les escribimos pidiendo simpatía, sino llamando a la solidaridad basada en valores humanos compartidos.",
      actions: { advocacy: "Abogar", volunteer: "Voluntariado", donate: "Apoyar" },
      signature: "La Familia Al-Dihani - La Voz de la Verdad desde el Corazón del Sáhara Occidental"
    }
  },
  tent: {
    title: "La Jaima Al-Dihani",
    subtitle: "Espacio de documentación y memoria viva",
    back: "Volver al Inicio",
    sections: { docs: "Documentos Legales", videos: "Registro de Violaciones", blog: "Pensamientos de la Jaima" },
    items: {
      docs: [
        { id: '1', title: 'Informe GTDFI (ONU)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'Llamamiento Urgente 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'Testimonios Notariales', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'Protesta en Ginebra: CDH', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'Demanda internacional de verdad y rendición de cuentas.' },
         { id: '2', title: 'El Llamamiento de la Madre', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'Una súplica a la conciencia internacional.' },
      ],
      blog: [
        { id: '1', title: 'Cuando el tiempo se detuvo', excerpt: 'El momento del arresto es una herida abierta...', date: '12 de Marzo de 2024' },
        { id: '2', title: 'Carta a mi hermano', excerpt: 'Prometemos no descansar hasta que seas libre.', date: '05 de Abril de 2024' },
      ]
    }
  },
  advocacy: {
    back: "Volver al Inicio",
    nav: { petition: "Petición", un: "Mecanismos ONU", diplomatic: "Diplomacia", support: "Apoyo" },
    petition: {
      title: "Firma por la Libertad y la Justicia",
      counterLabel: "Firmas Verificadas",
      form: { 
        name: "Nombre Completo", 
        country: "País", 
        countries: ["Seleccionar País...", "Sáhara Occidental", "Marruecos", "Argelia", "Francia", "España", "Otro"],
        email: "Correo Electrónico", 
        agree: "Respaldo este llamamiento urgente", 
        submit: "Firmar Petición" 
      }
    },
    unMechanisms: {
      title: "Campaña de Correspondencia ONU",
      copyButton: "Copiar Borrador",
      items: [
        { id: 'wgad', name: 'GTDA', desc: 'Grupo de Trabajo sobre la Detención Arbitraria.', template: 'Al Grupo de Trabajo sobre la Detención Arbitraria: Con respecto al caso de Mustafa Al-Dihani...' },
        { id: 'wgeid', name: 'GTDFI', desc: 'Grupo de Trabajo sobre las Desapariciones Forzadas o Involuntarias.', template: 'Al GTDFI: Se requiere intervención urgente...' },
        { id: 'ced', name: 'CED', desc: 'Comité contra la Desaparición Forzada.', template: 'A la Secretaría del CED: Informe de una violación de la Convención...' },
        { id: 'torture', name: 'Relator Especial', desc: 'Procedimientos Especiales de la ONU.', template: 'Al Relator Especial sobre la tortura: Alegaciones de malos tratos...' }
      ]
    },
    diplomatic: {
      title: "Presión Diplomática",
      columns: [
        { title: 'Parlamentarios Europeos (MEPs)', button: 'Ver Lista', template: 'Estimado Miembro del Parlamento Europeo...' },
        { title: 'Embajadas Extranjeras', button: 'Ver Misiones', template: 'Su Excelencia, escribo para expresar mi preocupación...' },
        { title: 'ONGs de Derechos Humanos', button: 'Ver Socios', template: 'A nuestros socios en la defensa de los derechos humanos...' }
      ]
    },
    support: {
      title: "Apoyar a la Familia Al-Dihani",
      donateBtn: "Donar",
      volunteerBtn: "Voluntariado"
    }
  },
  contact: {
    title: "Canales de Comunicación Seguros",
    subtitle: "Entendemos los riesgos de seguridad. Hemos diseñado estos canales para garantizar el cifrado de extremo a extremo.",
    back: "Volver",
    methods: {
      signal: { title: "Signal (Recomendado)", desc: "Llamadas/Mensajes cifrados.", note: "* Activar 'Mensajes que desaparecen'", action: "Copiar Número" },
      email: { title: "Correo Cifrado PGP", desc: "Para documentación oficial.", address: "contact@eldihani-justice.org", action: "Copiar", openBtn: "Abrir Cliente de Correo" },
      telegram: { title: "Telegram", desc: "Usar solo 'Chat Secreto'.", username: "@JusticeForMustafa", action: "Copiar ID" },
      meeting: { title: "Videoconferencia Segura", desc: "Peer-to-peer vía Jitsi (Sin registros).", btn: "Programar Informe", note: "* Enlace único generado tras confirmación." }
    },
    footer: "No se almacenan metadatos de usuario en este servidor."
  },
  chatbot: {
    button: "Preguntar a Mustafa",
    title: "Voz de Mustafa (IA)",
    disclaimer: "Respuestas basadas en documentos legales verificados",
    greeting: "Bienvenido. Soy la voz digital de Mustafa. Pregúntame sobre los hechos y la ley.",
    defaultReply: "Solo puedo responder preguntas relacionadas con el contexto legal y humanitario del caso.",
    options: { who: "¿Quién es Mustafa?", legal: "¿Estatus Legal?", help: "¿Cómo ayudar?", message: "Mensaje a la familia" },
    answers: {
      who: "Soy un defensor de derechos humanos y civil saharaui. Mi detención se debe a mi activismo pacífico.",
      legal: "Mi caso implica 'Detención Arbitraria' y 'Desaparición Forzada', violaciones del PIDCP.",
      help: "Firma la petición, escribe a los mecanismos de la ONU y crea conciencia.",
      message: "Mi familia permanece firme. Exigimos verdad, justicia y reparación."
    }
  }
};

// --- German Content (High Context/Legal) ---
const germanContent: Content = {
  meta: { title: "Gerechtigkeit für Al-Dihani", slogan: "Stimme der Gerechtigkeit", dir: 'ltr' },
  landing: {
    intro: "Aus dem schlagenden Herzen der Wüste, im Leid geschmiedet, wenden wir, die Familie Al-Dihani, uns an Sie. Umgeben von der Dunkelheit des erzwungenen Verschwindens und den Ketten der willkürlichen Inhaftierung, konnten sie unsere Träume nicht einkerkern. Diese Plattform ist die Stimme der Gerechtigkeit, wenn das Schweigen herrscht. Unsere Waffe ist das Wort, unser Schild ist das Völkerrecht, und unser Ziel ist ein gerechter Frieden. Hier ist unsere Geschichte, hier schlägt unser Puls weiter... standhaft bis zum Anbruch der Freiheit.",
    slogan: "Wir halten an der Wahrheit fest, lehnen Rache ab und glauben, dass der friedliche zivile Kampf der Weg zur Gerechtigkeit ist.",
    buttons: { story: "Die Geschichte", tent: "Al-Dihani Zelt", campaign: "Advocacy", contact: "Sicherer Kontakt" },
    counters: { days: "Tage willkürlicher Haft", supporters: "Globale Unterstützer", volunteers: "Freiwillige" }
  },
  footer: {
    privacy: "Datenschutzerklärung: Daten werden auf sicheren Servern gemäß DSGVO gespeichert. Wir geben keine Daten an Dritte weiter.",
    legal: "Rechtlicher Hinweis: Dies ist eine unabhängige, friedliche Zivilinitiative auf der Grundlage der Allgemeinen Erklärung der Menschenrechte."
  },
  story: {
    back: "Zurück zur Startseite",
    hero: {
      title: "Aus den Tiefen der Wüste... Die Botschaft eines Zeltes, das sich nicht dem Wind beugt",
      text: "Im Namen der Familie Al-Dihani... an das freie Gewissen der Welt. Wir schreiben nicht mit Tinte, sondern mit dem Puls eines Lebens, das im Warten verharrt."
    },
    manifesto: {
      title: "Wir sind keine Superhelden... Wir sind Rechteinhaber",
      text: "Wir haben nie nach Heldentum gesucht, noch haben wir diesen harten Weg gewählt. Wir wurden in einen Existenzkampf gezwungen, als uns das grundlegendste Recht – das Recht, das Schicksal eines geliebten Menschen zu kennen – gestohlen wurde. Unsere Geschichte handelt nicht nur von Inhaftierung; es ist die Geschichte einer Familie, die beschlossen hat, Schmerz in eine zivilisierte Stimme zu verwandeln, die von Frieden und Freiheit widerhallt und die Politik des Vergessens herausfordert."
    },
    brothers: {
      title: "Narben in der Erinnerung... und Arme, die Hoffnung bauen",
      items: [
        { name: "Mohamed Al-Dihani", role: "Der lebende Zeuge", img: "/mohamed.jpg", desc: "Er trug die Last des ersten Verschwindens und ebnete den Weg dafür, dass die Wahrheit trotz systemischer Risiken ausgesprochen wird." },
        { name: "Ibrahim Al-Dihani", role: "Auge der Wahrheit", desc: "Er dokumentiert jede Verletzung mit forensischer Präzision und stellt sicher, dass die Geschichte das festhält, was sie zu löschen versuchen." },
        { name: "Hamid Al-Dihani", role: "Verstand des Zeltes", desc: "Die strategische Stimme, die die Krise mit Weisheit managt und daran glaubt, dass das Völkerrecht stärker ist als Unterdrückung." }
      ]
    },
    mustafa: {
      title: "Mustafa",
      subtitle: "Die offene Wunde",
      text: "Und heute richten sich unsere Augen auf Mustafa. Derjenige, der den Preis für seinen friedlichen Aktivismus bezahlt hat. Seine willkürliche Inhaftierung ist nicht nur ein Angriff auf eine Einzelperson, sondern ein Versuch, eine ganze Familie zum Schweigen zu bringen. Er bleibt der Kompass unseres Kampfes und das Symbol unserer Standhaftigkeit gegen sozio-politische Marginalisierung."
    },
    cta: {
      title: "Seien Sie das Echo unserer Stimme",
      text: "Wir schreiben Ihnen nicht, um um Sympathie zu betteln, sondern um zur Solidarität auf der Grundlage gemeinsamer menschlicher Werte aufzurufen.",
      actions: { advocacy: "Eintreten", volunteer: "Freiwilligenarbeit", donate: "Unterstützen" },
      signature: "Die Familie Al-Dihani - Die Stimme der Wahrheit aus dem Herzen der Westsahara"
    }
  },
  tent: {
    title: "Al-Dihani Zelt",
    subtitle: "Ein Raum für Dokumentation und lebendige Erinnerung",
    back: "Zurück zur Startseite",
    sections: { docs: "Rechtsdokumente", videos: "Register der Verstöße", blog: "Gedanken aus dem Zelt" },
    items: {
      docs: [
        { id: '1', title: 'WGEID-Bericht (UN)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'Dringender Appell 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'Notariell beglaubigte Aussagen', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'Protest in Genf: UNHRC', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'Internationale Forderung nach Wahrheit und Rechenschaftspflicht.' },
         { id: '2', title: 'Appell der Mutter', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'Ein Flehen an das internationale Gewissen.' },
      ],
      blog: [
        { id: '1', title: 'Als die Zeit stehen blieb', excerpt: 'Der Moment der Verhaftung ist eine offene Wunde...', date: '12. März 2024' },
        { id: '2', title: 'Brief an meinen Bruder', excerpt: 'Wir versprechen, nicht zu ruhen, bis du frei bist.', date: '05. April 2024' },
      ]
    }
  },
  advocacy: {
    back: "Zurück zur Startseite",
    nav: { petition: "Petition", un: "UN-Mechanismen", diplomatic: "Diplomatie", support: "Unterstützung" },
    petition: {
      title: "Unterschreiben Sie für Freiheit und Gerechtigkeit",
      counterLabel: "Verifizierte Unterschriften",
      form: { 
        name: "Vollständiger Name", 
        country: "Land", 
        countries: ["Land auswählen...", "Westsahara", "Marokko", "Algerien", "Frankreich", "Spanien", "USA", "Andere"],
        email: "E-Mail-Adresse", 
        agree: "Ich unterstütze diesen dringenden Appell", 
        submit: "Petition unterschreiben" 
      }
    },
    unMechanisms: {
      title: "UN-Korrespondenzkampagne",
      copyButton: "Entwurf kopieren",
      items: [
        { id: 'wgad', name: 'WGAD', desc: 'Arbeitsgruppe für willkürliche Inhaftierungen.', template: 'An die Arbeitsgruppe für willkürliche Inhaftierungen: Bezüglich des Falls Mustafa Al-Dihani...' },
        { id: 'wgeid', name: 'WGEID', desc: 'Arbeitsgruppe für erzwungenes oder unfreiwilliges Verschwindenlassen.', template: 'An die WGEID: Dringende Intervention erforderlich...' },
        { id: 'ced', name: 'CED', desc: 'Ausschuss gegen das Verschwindenlassen.', template: 'An das CED-Sekretariat: Meldung eines Verstoßes gegen die Konvention...' },
        { id: 'torture', name: 'Sonderberichterstatter', desc: 'UN-Sonderverfahren.', template: 'An den Sonderberichterstatter über Folter: Vorwürfe der Misshandlung...' }
      ]
    },
    diplomatic: {
      title: "Diplomatischer Druck",
      columns: [
        { title: 'EU-Parlamentarier (MdEP)', button: 'Liste ansehen', template: 'Sehr geehrtes Mitglied des Europäischen Parlaments...' },
        { title: 'Ausländische Botschaften', button: 'Missionen ansehen', template: 'Eure Exzellenz, ich schreibe Ihnen, um meine Besorgnis auszudrücken...' },
        { title: 'Menschenrechts-NGOs', button: 'Partner ansehen', template: 'An unsere Partner bei der Verteidigung der Menschenrechte...' }
      ]
    },
    support: {
      title: "Unterstützen Sie die Familie Al-Dihani",
      donateBtn: "Spenden",
      volunteerBtn: "Kompetenz-Freiwilligendienst"
    }
  },
  contact: {
    title: "Sichere Kommunikationskanäle",
    subtitle: "Wir verstehen die Sicherheitsrisiken. Wir haben diese Kanäle entwickelt, um eine Ende-zu-Ende-Verschlüsselung zu gewährleisten.",
    back: "Zurück",
    methods: {
      signal: { title: "Signal (Empfohlen)", desc: "Verschlüsselte Anrufe/Nachrichten.", note: "* 'Verschwindende Nachrichten' aktivieren", action: "Nummer kopieren" },
      email: { title: "PGP-verschlüsselte E-Mail", desc: "Für offizielle Dokumentation.", address: "contact@eldihani-justice.org", action: "Kopieren", openBtn: "E-Mail-Client öffnen" },
      telegram: { title: "Telegram", desc: "Nur 'Geheimen Chat' verwenden.", username: "@JusticeForMustafa", action: "ID kopieren" },
      meeting: { title: "Sichere Videokonferenz", desc: "Peer-to-Peer via Jitsi (Keine Logs).", btn: "Briefing planen", note: "* Einmaliger Link nach Bestätigung." }
    },
    footer: "Auf diesem Server werden keine Benutzer-Metadaten gespeichert."
  },
  chatbot: {
    button: "Frag Mustafa",
    title: "Stimme von Mustafa (KI)",
    disclaimer: "Antworten basieren auf verifizierten Rechtsdokumenten",
    greeting: "Willkommen. Ich bin die digitale Stimme von Mustafa. Fragen Sie mich nach den Fakten und dem Recht.",
    defaultReply: "Ich kann nur Fragen im Zusammenhang mit dem rechtlichen und humanitären Kontext des Falls beantworten.",
    options: { who: "Wer ist Mustafa?", legal: "Rechtsstatus?", help: "Wie helfen?", message: "Nachricht an die Familie" },
    answers: {
      who: "Ich bin Menschenrechtsverteidiger und saharauischer Zivilist. Meine Inhaftierung beruht auf meinem friedlichen Aktivismus.",
      legal: "Mein Fall beinhaltet 'Willkürliche Inhaftierung' und 'Erzwungenes Verschwindenlassen', Verstöße gegen den IPbpR.",
      help: "Unterschreiben Sie die Petition, schreiben Sie an UN-Mechanismen und schaffen Sie Bewusstsein.",
      message: "Meine Familie bleibt standhaft. Wir fordern Wahrheit, Gerechtigkeit und Wiedergutmachung."
    }
  }
};

// --- Italian Content (High Context/Legal) ---
const italianContent: Content = {
  meta: { title: "Giustizia per Al-Dihani", slogan: "Voce della Giustizia", dir: 'ltr' },
  landing: {
    intro: "Dal cuore pulsante del deserto, forgiati nella sofferenza, noi, la famiglia Al-Dihani, ci rivolgiamo a voi. Circondati dall'oscurità della sparizione forzata e dalle catene della detenzione arbitraria, non sono riusciti a imprigionare i nostri sogni. Questa piattaforma è la voce della giustizia quando cala il silenzio. La nostra arma è la parola, il nostro scudo è il diritto internazionale e il nostro obiettivo è una pace giusta. Ecco la nostra storia, qui il nostro polso continua... saldo fino all'alba della libertà.",
    slogan: "Ci atteniamo alla verità, rifiutiamo la vendetta e crediamo che la lotta civile pacifica sia la via per la giustizia.",
    buttons: { story: "La Narrazione", tent: "Tenda Al-Dihani", campaign: "Advocacy", contact: "Contatto Sicuro" },
    counters: { days: "Giorni di Detenzione Arbitraria", supporters: "Sostenitori Globali", volunteers: "Volontari" }
  },
  footer: {
    privacy: "Informativa sulla Privacy: I dati sono archiviati su server sicuri conformi al GDPR. Non condividiamo dati con terze parti.",
    legal: "Avviso Legale: Questa è un'iniziativa civile pacifica indipendente basata sulla Dichiarazione Universale dei Diritti Umani."
  },
  story: {
    back: "Torna alla Home",
    hero: {
      title: "Dalle profondità del deserto... Il messaggio di una tenda che non si piega al vento",
      text: "A nome della famiglia Al-Dihani... alla coscienza libera del mondo. Non scriviamo con l'inchiostro, ma con il battito di una vita sospesa nell'attesa."
    },
    manifesto: {
      title: "Non siamo supereroi... Siamo titolari di diritti",
      text: "Non abbiamo mai cercato l'eroismo, né abbiamo scelto questo duro cammino. Siamo stati costretti a una battaglia per l'esistenza quando ci è stato rubato il diritto più fondamentale: il diritto di conoscere il destino di una persona cara. La nostra storia non riguarda solo la detenzione; riguarda una famiglia che ha deciso di trasformare il dolore in una voce civile che risuona di pace e libertà, sfidando la politica dell'oblio."
    },
    brothers: {
      title: "Cicatrices nella memoria... e braccia che costruiscono speranza",
      items: [
        { name: "Mohamed Al-Dihani", role: "Il Testimone Vivente", img: "/mohamed.jpg", desc: "Ha portato il peso della prima sparizione, aprendo la strada affinché la verità fosse raccontata nonostante i rischi sistemici." },
        { name: "Ibrahim Al-Dihani", role: "L'Occhio della Verità", desc: "Documenta ogni violazione con precisione forense, assicurando che la storia registri ciò che tentano di cancellare." },
        { name: "Hamid Al-Dihani", role: "La Mente della Tenda", desc: "La voce strategica che gestisce la crisi con saggezza, credendo che il diritto internazionale sia più forte dell'oppressione." }
      ]
    },
    mustafa: {
      title: "Mustafa",
      subtitle: "La Ferita Aperta",
      text: "E oggi, i nostri occhi si rivolgono a Mustafa. Colui che ha pagato il prezzo del suo attivismo pacifico. La sua detenzione arbitraria non è solo un attacco a un individuo, ma un tentativo di mettere a tacere un'intera famiglia. Rimane la bussola della nostra lotta e il titolo della nostra fermezza contro l'emarginazione socio-politica."
    },
    cta: {
      title: "Siate l'eco della nostra voce",
      text: "Non vi scriviamo per implorare simpatia, ma per chiedere solidarietà basata su valori umani condivisi. La vostra voce fa sentire la nostra.",
      actions: { advocacy: "Sostenere", volunteer: "Volontariato", donate: "Supportare" },
      signature: "La Famiglia Al-Dihani - La Voce della Verità dal Cuore del Sahara Occidentale"
    }
  },
  tent: {
    title: "Tenda Al-Dihani",
    subtitle: "Uno spazio per la documentazione e la memoria viva",
    back: "Torna alla Home",
    sections: { docs: "Documenti Legali", videos: "Registro delle Violazioni", blog: "Pensieri dalla Tenda" },
    items: {
      docs: [
        { id: '1', title: 'Rapporto WGEID (ONU)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'Appello Urgente 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'Testimonianze familiari autenticate', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'Protesta a Ginevra: UNHRC', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'Richiesta internazionale di verità e responsabilità.' },
         { id: '2', title: 'Appello della Madre', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'Una supplica alla coscienza internazionale.' },
      ],
      blog: [
        { id: '1', title: 'Quando il tempo si è fermato', excerpt: 'Il momento dell\'arresto è una ferita aperta...', date: '12 Marzo 2024' },
        { id: '2', title: 'Lettera a mio fratello', excerpt: 'Promettiamo di non riposare finché non sarai libero.', date: '05 Aprile 2024' },
      ]
    }
  },
  advocacy: {
    back: "Torna alla Home",
    nav: { petition: "Petizione", un: "Meccanismi ONU", diplomatic: "Diplomazia", support: "Supporto" },
    petition: {
      title: "Firma per la Libertà e la Giustizia",
      counterLabel: "Firme Verificate",
      form: { 
        name: "Nome Completo", 
        country: "Paese", 
        countries: ["Seleziona Paese...", "Sahara Occidentale", "Marocco", "Algeria", "Francia", "Spagna", "USA", "Altro"],
        email: "Indirizzo Email", 
        agree: "Sostengo questo appello urgente", 
        submit: "Firma Petizione" 
      }
    },
    unMechanisms: {
      title: "Campagna di Corrispondenza ONU",
      copyButton: "Copia Bozza",
      items: [
        { id: 'wgad', name: 'WGAD', desc: 'Gruppo di lavoro sulla detenzione arbitraria.', template: 'Al Gruppo di lavoro sulla detenzione arbitraria: Riguardo al caso di Mustafa Al-Dihani...' },
        { id: 'wgeid', name: 'WGEID', desc: 'Gruppo di lavoro sulle sparizioni forzate o involontarie.', template: 'Al WGEID: Intervento urgente richiesto...' },
        { id: 'ced', name: 'CED', desc: 'Comitato sulle sparizioni forzate.', template: 'Al Segretariato del CED: Segnalazione di una violazione della Convenzione...' },
        { id: 'torture', name: 'Relatore Speciale', desc: 'Procedure speciali ONU.', template: 'Al Relatore Speciale sulla tortura: Accuse di maltrattamenti...' }
      ]
    },
    diplomatic: {
      title: "Pressione Diplomatica",
      columns: [
        { title: 'Parlamentari Europei (MEP)', button: 'Vedi Elenco', template: 'Gentile Membro del Parlamento Europeo...' },
        { title: 'Ambasciate Straniere', button: 'Vedi Missioni', template: 'Vostra Eccellenza, scrivo per esprimere preoccupazione...' },
        { title: 'ONG per i Diritti Umani', button: 'Vedi Partner', template: 'Ai nostri partner nella difesa dei diritti umani...' }
      ]
    },
    support: {
      title: "Sostieni la Famiglia Al-Dihani",
      donateBtn: "Dona",
      volunteerBtn: "Volontariato di Competenze"
    }
  },
  contact: {
    title: "Canali di Comunicazione Sicuri",
    subtitle: "Comprendiamo i rischi per la sicurezza. Abbiamo progettato questi canali per garantire la crittografia end-to-end.",
    back: "Indietro",
    methods: {
      signal: { title: "Signal (Consigliato)", desc: "Chiamate/Messaggi crittografati.", note: "* Attiva 'Messaggi a scomparsa'", action: "Copia Numero" },
      email: { title: "Email Crittografata PGP", desc: "Per documentazione ufficiale.", address: "contact@eldihani-justice.org", action: "Copia", openBtn: "Apri Client Email" },
      telegram: { title: "Telegram", desc: "Usa solo 'Chat Segreta'.", username: "@JusticeForMustafa", action: "Copia ID" },
      meeting: { title: "Videoconferenza Sicura", desc: "Peer-to-peer via Jitsi (Nessun registro).", btn: "Pianifica Briefing", note: "* Link unico generato dopo conferma." }
    },
    footer: "Nessun metadato utente viene memorizzato su questo server."
  },
  chatbot: {
    button: "Chiedi a Mustafa",
    title: "Voce di Mustafa (IA)",
    disclaimer: "Risposte basate su documenti legali verificati",
    greeting: "Benvenuto. Sono la voce digitale di Mustafa. Chiedimi i fatti e la legge.",
    defaultReply: "Posso rispondere solo a domande relative al contesto legale e umanitario del caso.",
    options: { who: "Chi è Mustafa?", legal: "Stato Legale?", help: "Come aiutare?", message: "Messaggio alla famiglia" },
    answers: {
      who: "Sono un difensore dei diritti umani e civile saharawi. La mia detenzione deriva dal mio attivismo pacifico.",
      legal: "Il mio caso comporta 'Detenzione Arbitraria' e 'Sparizione Forzata', violazioni del Patto ICCPR.",
      help: "Firma la petizione, scrivi ai meccanismi ONU e diffondi consapevolezza.",
      message: "La mia famiglia rimane salda. Chiediamo verità, giustizia e riparazione."
    }
  }
};

// --- Arabic Content (Source) ---
const arabicContent: Content = {
  meta: { title: "العدالة لعائلة الديحاني", slogan: "صوت العدالة", dir: 'rtl' },
  landing: {
    intro: "من قلب الصحراء النابض، ومن رحم المعاناة التي صاغت يقيننا، نطل عليكم نحن عائلة الديحاني. حاصرونا بعتمة الاختفاء وقيود الاعتقال، لكنهم عجزوا عن سجن أحلامنا. هذه المنصة ليست مجرد موقع، بل هي صوت العدالة حين يُطبق الصمت. سلاحنا الكلمة، ودرعنا الحق، وغايتنا سلامٌ عادل. هنا تجدون حكايتنا، وهنا يستمر نبضنا.. صامدين حتى بزوغ فجر الحرية.",
    slogan: "نتمسّك بالحقيقة، ونرفض الانتقام، ونؤمن بأن النضال السلمي هو الطريق إلى العدالة",
    buttons: { story: "القصة", tent: "خيمة الديحاني", campaign: "حملة المناصرة", contact: "التواصل" },
    counters: { days: "يوماً في الاعتقال", supporters: "مناصر دولي", volunteers: "متطوع" }
  },
  footer: {
    privacy: "سياسة الخصوصية: بياناتكم تُحفظ في خوادم آمنة ومشفرة.",
    legal: "إخلاء مسؤولية: هذه المنصة مبادرة مدنية سلمية مستقلة تستند للقانون الدولي."
  },
  story: {
    back: "عودة للرئيسية",
    hero: {
      title: "من عمق الصحراء.. رسالة خيمة لم تنحنِ للريح",
      text: "باسم عائلة الديحاني... إلى كل ضمير حي. نحن لا نكتب حبراً، بل نكتب نبض حياة معلقة في الانتظار."
    },
    manifesto: {
      title: "لسنا أبطالاً خارقين.. نحن أصحاب حق",
      text: "لم نكن يوماً نبحث عن البطولة، ولم نختر هذا الطريق الوعر. فُرضت علينا معركة الوجود حين سُلب منا أبسط الحقوق: حق معرفة مصير الأحبة. حكايتنا ليست مجرد اعتقال؛ هي حكاية عائلة قررت أن تحول الألم إلى صوت حضاري يصدح بالسلمية والحرية."
    },
    brothers: {
      title: "جراحٌ في الذاكرة.. وسواعد تبني الأمل",
      items: [
        { name: "محمد الديحاني", role: "الشاهد الحي", img: "/mohamed.jpg", desc: "حمل عبء الاختفاء الأول، ومهد الطريق للحقيقة أن تُقال رغم المخاطر." },
        { name: "إبراهيم الديحاني", role: "عين الحقيقة", desc: "يوثق كل انتهاك بدقة، ويضمن أن التاريخ يسجل ما يحاولون محوه." },
        { name: "حميد الديحاني", role: "عقل الخيمة", desc: "الصوت الاستراتيجي الذي يدير الأزمة بحكمة، مؤمناً بأن القانون أقوى من القمع." }
      ]
    },
    mustafa: {
      title: "مصطفى",
      subtitle: "الجرح المفتوح",
      text: "واليوم، تتجه أنظارنا إلى مصطفى. من دفع ثمن نشاطه السلمي. اعتقاله التعسفي ليس مجرد اعتداء على فرد، بل هو محاولة لإسكات عائلة بأكملها. هو بوصلة نضالنا وعنوان صمودنا."
    },
    cta: {
      title: "كونوا صدى لصوتنا",
      text: "نحن لا نكتب إليكم استجداءً، بل نداءً للتضامن. صوتكم يمنح صوتنا صدىً لا يمكن تجاهله.",
      actions: { advocacy: "بأصواتكم", volunteer: "بمهاراتكم", donate: "بدعمكم" },
      signature: "عائلة الديحاني - صوت الحقيقة من قلب الصحراء الغربية"
    }
  },
  tent: {
    title: "خيمة الديحاني",
    subtitle: "مساحة للتوثيق والذاكرة الحية",
    back: "عودة للرئيسية",
    sections: { docs: "الوثائق والتقارير", videos: "سجل الانتهاكات", blog: "خواطر من الخيمة" },
    items: {
      docs: [
        { id: '1', title: 'تقرير الفريق العامل (WGEID)', date: '2023-11-15', url: '#' },
        { id: '2', title: 'النداء العاجل رقم 402/2024', date: '2024-01-20', url: '#' },
        { id: '3', title: 'شهادات العائلة الموثقة', date: '2024-02-10', url: '#' },
      ],
      videos: [
         { id: '1', title: 'وقفة جنيف أمام مجلس حقوق الإنسان', thumbnail: 'https://picsum.photos/id/12/400/225', description: 'مطالبة دولية بالكشف عن المصير.' },
         { id: '2', title: 'رسالة والدة المعتقل', thumbnail: 'https://picsum.photos/id/22/400/225', description: 'مناشدة لكل ضمير حي.' },
      ],
      blog: [
        { id: '1', title: 'حين توقف الزمن في منزلنا', excerpt: 'لحظة الاعتقال ليست مجرد ذكرى، بل هي جرح مفتوح...', date: '12 مارس 2024' },
        { id: '2', title: 'رسالة إلى أخي خلف القضبان', excerpt: 'نعدك أننا لن نكل حتى نراك حراً.', date: '05 أبريل 2024' },
      ]
    }
  },
  advocacy: {
    back: "عودة للرئيسية",
    nav: { petition: "حملة التوقيع", un: "مراسلات الأمم المتحدة", diplomatic: "الضغط الدبلوماسي", support: "الدعم والتبرع" },
    petition: {
      title: "وقّع/ي من أجل الحرية والعدالة",
      counterLabel: "عدد التوقيعات الحالية",
      form: { 
        name: "الاسم الكامل", 
        country: "الدولة", 
        countries: ["اختر الدولة...", "الجمهورية الصحراوية", "المغرب", "الجزائر", "فرنسا", "إسبانيا", "أخرى"],
        email: "البريد الإلكتروني", 
        agree: "أوافق على الانضمام لقائمة المناصرين", 
        submit: "أوقع الآن" 
      }
    },
    unMechanisms: {
      title: "حملة المراسلات للآليات الأممية",
      copyButton: "نسخ نص الرسالة",
      items: [
        { id: 'wgad', name: 'فريق الاحتجاز التعسفي', desc: 'آلية أممية للتحقيق.', template: 'إلى الفريق العامل...' },
        { id: 'wgeid', name: 'فريق الاختفاء القسري', desc: 'لكشف المصير.', template: 'إلى الفريق العامل...' },
        { id: 'ced', name: 'لجنة الاختفاء القسري', desc: 'لجنة المراقبة.', template: 'عناية لجنة CED...' },
        { id: 'torture', name: 'المقرر الخاص بالتعذيب', desc: 'خبير مستقل.', template: 'عناية المقرر الخاص...' }
      ]
    },
    diplomatic: {
      title: "حملة المراسلات للسفارات",
      columns: [
        { title: 'البرلمانيون الأوروبيون', button: 'عرض القائمة', template: 'عزيزي عضو البرلمان...' },
        { title: 'السفارات الأجنبية', button: 'عرض السفارات', template: 'سعادة السفير...' },
        { title: 'المنظمات الحقوقية', button: 'عرض المنظمات', template: 'إلى شركائنا...' }
      ]
    },
    support: {
      title: "ادعموا صمود العائلة",
      donateBtn: "تبرع الآن",
      volunteerBtn: "تطوع بمهاراتك"
    }
  },
  contact: {
    title: "نحن هنا.. لنسمعك بأمان",
    subtitle: "قنوات اتصال متعددة تضمن خصوصيتك وتشفير محادثاتك.",
    back: "عودة للرئيسية",
    methods: {
      signal: { title: "عبر تطبيق Signal", desc: "محادثات مشفرة بالكامل.", note: "* يفضل تفعيل 'الرسائل ذاتية الاختفاء'", action: "نسخ" },
      email: { title: "البريد المشفر", desc: "لإرسال الوثائق الرسمية.", address: "contact@eldihani-justice.org", action: "نسخ", openBtn: "فتح البريد" },
      telegram: { title: "عبر Telegram", desc: "استخدم 'محادثة سرية' للتشفير.", username: "@JusticeForMustafa", action: "نسخ" },
      meeting: { title: "اجتماع مباشر آمن", desc: "لقاء عبر Jitsi (لا يسجل البيانات).", btn: "حجز موعد", note: "* سيصلك رابط الغرفة المشفرة." }
    },
    footer: "بياناتك لا يتم تخزينها على هذا الموقع."
  },
  chatbot: {
    button: "إسأل مصطفى",
    title: "صوت مصطفى (AI)",
    disclaimer: "هذا النظام يجيب بناءً على الوثائق",
    greeting: "أهلاً بك. أنا صوت مصطفى. اسألني عن الحقيقة.",
    defaultReply: "عذراً، أجيب فقط في سياق القضية.",
    options: { who: "من هو مصطفى؟", legal: "الوضع القانوني؟", help: "كيف أساعد؟", message: "رسالة للعائلة" },
    answers: {
      who: "أنا ناشط حقوقي ومواطن صحراوي. اعتقالي جاء بسبب نشاطي السلمي.",
      legal: "قضيتي هي 'اعتقال تعسفي' واختفاء قسري.",
      help: "وقع العريضة وراسل المنظمات.",
      message: "عائلتي صامدة ومطلبنا العدالة."
    }
  }
};

export const translations: Record<Language, Content> = {
  ar: arabicContent,
  en: englishContent,
  fr: frenchContent,
  es: spanishContent,
  de: germanContent,
  it: italianContent,
};