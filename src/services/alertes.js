const MOCK = [
  {
    id: "1",
    titre: "Collecte des déchets domestiques est reportée",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-12",
    resume:
      "La collecte prévue ce mardi est décalée au lendemain en raison des conditions météorologiques.",
    description:
      "En raison des fortes accumulations de neige et de glace, les camions de collecte ne pourront pas circuler en toute sécurité. Nous demandons aux citoyens de ne sortir leurs bacs que mercredi matin avant 7h. Merci de votre précieuse collaboration.",
  },
  {
    id: "2",
    titre: "Coupure d'eau – Boulevard Henri-Bourassa Est",
    arrondissement: "Montréal-Nord",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-05-13",
    resume:
      "Interruption temporaire du service d'eau entre le boulevard Saint-Vital et l'avenue Lausanne.",
    description:
      "Une intervention d'urgence sur le réseau d'aqueduc principal nécessite la fermeture des valves. L'eau sera coupée de 9h00 à 16h00. Un avis d'ébullition préventif de 48 heures sera en vigueur dès la remise en service.",
  },
  {
    id: "3",
    titre: "Fermeture de rue pour travaux majeurs",
    arrondissement: "Le Plateau-Mont-Royal",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-14",
    resume:
      "Fermeture complète de l'avenue du Mont-Royal entre Saint-Denis et Christophe-Colomb.",
    description:
      "Travaux de réfection des infrastructures souterraines (gaz et électricité). Des détours balisés seront mis en place pour les automobilistes. Les trottoirs resteront accessibles aux piétons et l'accès aux commerces est maintenu.",
  },
  {
    id: "4",
    titre: "Collecte spéciale de résidus domestiques dangereux (RDD)",
    arrondissement: "Rosemont-La Petite-Patrie",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-14",
    resume:
      "Apportez vos peintures, huiles et vieux composants électroniques au dépôt temporaire.",
    description:
      "Une collecte mobile sera installée dans le stationnement du parc Maisonneuve de 9h à 17h. Veuillez présenter une preuve de résidence de l'arrondissement à l'entrée.",
  },
  {
    id: "5",
    titre: "Avis d'ébullition d'eau préventif",
    arrondissement: "Ville-Marie",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-05-15",
    resume:
      "Les résidents du secteur centre-ville doivent faire bouillir l'eau pendant au moins 1 minute.",
    description:
      "En raison d'une baisse de pression localisée dans le réseau de distribution, nous recommandons de faire bouillir l'eau à gros bouillons avant toute consommation (boisson, brossage des dents, préparation des repas).",
  },
  {
    id: "6",
    titre: "Entretien des voies cyclables",
    arrondissement: "Le Plateau-Mont-Royal",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-15",
    resume: "Nettoyage annuel et marquage au sol sur l'axe de la rue Rachel.",
    description:
      "Les opérations se dérouleront de nuit pour minimiser l'impact sur les cyclistes. Veuillez libérer les espaces de stationnement adjacents selon la signalisation temporaire mise en place.",
  },
  {
    id: "7",
    titre: "Rappel de bacs de recyclage non conformes",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-11",
    resume:
      "Seuls les bacs roulants verts officiels de la Ville seront ramassés à partir du mois prochain.",
    description:
      "Les sacs de plastique déposés à côté des bacs ne seront plus tolérés afin de réduire l'empreinte écologique et d'accélérer le tri au centre de traitement.",
  },
  {
    id: "8",
    titre: "Remplacement d'une borne-fontaine défectueuse",
    arrondissement: "Montréal-Nord",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-05-10",
    resume: "Baisse de pression d'eau à prévoir sur la rue d'Amiens.",
    description:
      "Les équipes interviendront entre 8h et 12h. L'eau pourrait présenter une coloration rousse temporaire. Laissez couler l'eau froide quelques minutes jusqu'à ce qu'elle devienne limpide.",
  },
  {
    id: "9",
    titre: "Réfection des trottoirs sur la rue Sherbrooke",
    arrondissement: "Ville-Marie",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-09",
    resume: "Entraves piétonnes et perte de stationnement du côté nord.",
    description:
      "Travaux d'accessibilité universelle pour l'aménagement de rampes pour fauteuils roulants. Durée estimée des travaux : 2 semaines.",
  },
  {
    id: "10",
    titre: "Distribution gratuite de compost aux citoyens",
    arrondissement: "Rosemont-La Petite-Patrie",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-08",
    resume: "Venez chercher du compost de qualité pour vos jardins et balcons.",
    description:
      "Rendez-vous aux ateliers municipaux. Limite de deux seaux par foyer. Apportez vos propres contenants et votre pelle !",
  },
  {
    id: "11",
    titre: "Modernisation des feux de circulation circulant",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-07",
    resume:
      "Feux clignotants et présence de signaleurs à l'intersection Gouin / Saint-Denis.",
    description:
      "Installation de nouveaux capteurs intelligents pour optimiser le transit aux heures de pointe. Ralentissement important à prévoir dans le secteur.",
  },
  {
    id: "12",
    titre: "Nettoyage du réseau d'égouts",
    arrondissement: "Montréal-Nord",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-05-06",
    resume:
      "Odeurs temporaires possibles et bruits dans la plomberie des résidences.",
    description:
      "Opération de curage hydrodynamique pour prévenir les refoulements d'égouts avant la saison des pluies d'été. Aucun impact sur la potabilité de l'eau.",
  },
  {
    id: "13",
    titre: "Aménagement d'une zone piétonne d'été",
    arrondissement: "Le Plateau-Mont-Royal",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-05",
    resume: "Installation de mobilier urbain et de bacs de plantation.",
    description:
      "La rue Duluth devient piétonne pour la saison estivale. Les livraisons commerciales seront autorisées uniquement entre 6h00 et 10h00 le matin.",
  },
  {
    id: "14",
    titre: "Modification de l'horaire de l'Écocentre",
    arrondissement: "Ville-Marie",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-04",
    resume:
      "L'écocentre prolonge ses heures d'ouverture en soirée pour la période des déménagements.",
    description:
      "Pour éviter les dépôts sauvages, le site sera ouvert jusqu'à 20h00 tous les jours de la semaine du 15 mai au 15 juillet.",
  },
  {
    id: "15",
    titre: "Raccordement d'une nouvelle conduite d'eau",
    arrondissement: "Rosemont-La Petite-Patrie",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-05-03",
    resume: "Coupure d'eau planifiée pour les résidents de la 1ère Avenue.",
    description:
      "Les travaux auront lieu la nuit de mardi à mercredi de 23h00 à 5h00 afin de limiter les désagréments pour les commerces locaux.",
  },
  {
    id: "16",
    titre: "Travaux d'asphaltage d'urgence",
    arrondissement: "Montréal-Nord",
    sujet: "Travaux et voirie",
    dateEmission: "2026-05-02",
    resume: "Colmatage des nids-de-poule sur le boulevard Pie-IX.",
    description:
      "Fermeture d'une voie sur trois en direction sud. Les équipes mobiles travailleront rapidement, mais attendez-vous à de la congestion routière.",
  },
  {
    id: "17",
    titre: "Nouveau calendrier de collecte des résidus alimentaires",
    arrondissement: "Ahuntsic-Cartierville",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-05-01",
    resume:
      "Le bac brun sera désormais ramassé toutes les semaines à partir de juin.",
    description:
      "Consultez le nouveau feuillet distribué dans votre boîte aux lettres pour connaître votre journée attitrée selon votre secteur.",
  },
  {
    id: "18",
    titre: "Inspection visuelle des vannes d'aqueduc",
    arrondissement: "Ville-Marie",
    sujet: "Eau et aqueduc",
    dateEmission: "2026-04-30",
    resume:
      "Présence de camions de la ville bloquant partiellement la voie de droite.",
    description:
      "Inspection de routine annuelle pour s'assurer du bon fonctionnement du réseau incendie du Vieux-Montréal. Aucune coupure d'eau prévue.",
  },
  {
    id: "19",
    titre: "Installation de ralentisseurs de vitesse",
    arrondissement: "Rosemont-La Petite-Patrie",
    sujet: "Travaux et voirie",
    dateEmission: "2026-04-29",
    resume:
      "Sécurisation des abords de l'école primaire Saint-François-Solano.",
    description:
      "Trois nouveaux dos d'âne allongés seront construits pour forcer le respect de la zone de 30 km/h. Circulation locale uniquement pendant le chantier.",
  },
  {
    id: "20",
    titre: "Collecte des encombrants (gros morceaux)",
    arrondissement: "Le Plateau-Mont-Royal",
    sujet: "Déchets et recyclage",
    dateEmission: "2026-04-28",
    resume:
      "Rappel des règles pour le dépôt des matelas, meubles et électroménagers.",
    description:
      "Les objets doivent être déposés en bordure de trottoir après 20h00 la veille de la collecte. Les appareils contenant du fréon (frigos) nécessitent une demande de ramassage distincte en ligne.",
  },
];

export async function getAlertes() {
  await new Promise((r) => setTimeout(r, 200)); // simule la latence réseau
  return MOCK;
}

export async function getAlerteById(id) {
  const alertes = await getAlertes();
  return alertes.find((a) => a.id === id);
}
