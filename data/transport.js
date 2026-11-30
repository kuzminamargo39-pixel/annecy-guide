/* Transportation — content from the Annecy Guide document (section by Christopher).
   The document has this section in French and in English; both are used as written.
   Links point to the official websites of the services the document names. */
(function () {
  const L = (en, fr) => ({ en, fr: fr === undefined ? en : fr });

  window.TRANSPORT_DATA = {
    intro: L(
      "This is information about transportation in Annecy. There are four parts: buses, public transportation, flights and bikes. This guide is useful for new students.",
      "Ce sont des informations sur le transport à Annecy. Il y a quatre parties : le bus, les transports en commun, l'avion et le vélo. Le guide est utile pour les nouveaux étudiants."
    ),
    labels: {
      seeAlso: L("See also", "Voir aussi"),
      openMap: L("Open the full network map", "Ouvrir le plan complet du réseau"),
      recommend: L("I recommend", "Je recommande"),
      prices: L("Prices", "Tarifs"),
      goodToKnow: L("Good to know", "Bon à savoir")
    },
    sections: [
      {
        id: "bus", mode: "bus",
        title: L("Buses", "Le bus"),
        lede: L("The city bus network in Annecy is called Sibra. It is practical and cheap for young people.", "À Annecy, le bus s'appelle Sibra. C'est pratique et pas cher pour les jeunes."),
        prices: [
          { label: L("Single ticket", "Ticket"), value: "1,50 €", en: "€1.50", note: null },
          { label: L("Oùra card", "Carte Oùra"), value: "5 €", en: "€5", note: L("Valid for 8 years", "Valable 8 ans") },
          { label: L("Student annual pass", "Abonnement annuel étudiant"), value: "≈ 80 €", en: "≈ €80", note: L("For a whole year! Bring your student card or proof of enrolment.", "Pour une année ! Prenez votre carte étudiant ou votre attestation de scolarité."), highlight: true }
        ],
        points: [
          L("The Espace Sibra office is at 21 rue de la Gare, next to the train station. You can buy the Oùra card there.", "L'Espace Sibra est au 21 rue de la Gare, à côté de la gare. Là, vous pouvez acheter la carte Oùra."),
          L("The Sibra app has more information about prices and passes.", "Dans l'application Sibra, il y a plus d'informations sur les prix et les abonnements."),
          L("Use Google Maps to find the right bus. Google Maps shows live whether the bus is late or early.", "Utilisez Google Maps pour trouver le bon bus. Avec Google Maps, on voit en direct si le bus est en retard ou en avance."),
          L("There are fewer buses on Sundays.", "Le dimanche, il y a moins de bus.")
        ],
        place: { name: "Espace Sibra", address: "21 rue de la Gare, Annecy", img: "img/transport/espace-sibra.webp", alt: L("Entrance of the Espace Sibra office", "Entrée de l'Espace Sibra") },
        map: { img: "img/transport/sibra-network-map.webp", alt: L("Map of the Sibra bus network in Annecy", "Plan du réseau de bus Sibra à Annecy") },
        links: [{ label: "Sibra", url: "https://www.sibra.fr/" }],
        cross: [{ tab: "activities", id: "act-plage-municipale-de-talloires", label: L("Beaches by Sibra bus 20", "Plages en bus Sibra 20") }]
      },
      {
        id: "train", mode: "train",
        title: L("Public transportation: trains and coaches", "Les transports en commun : le train et le car"),
        lede: L("Annecy train station is in the city centre. Trains go to Lyon, Paris and Geneva.", "La gare d'Annecy est au centre-ville. Le train va à Lyon, à Paris et à Genève."),
        points: [
          L("To get to Geneva, take the Léman Express.", "Pour aller à Genève, prenez le Léman Express."),
          L("Buy tickets in the SNCF Connect app.", "Achetez vos billets sur l'application SNCF Connect."),
          L("If you are 12–27, get the Carte Avantage Jeune for cheaper tickets.", "Vous avez entre 12 et 27 ans ? Achetez la Carte Avantage Jeune. Les billets sont moins chers."),
          L("FlixBus and BlaBlaCar are great options for travelling to other cities and to Geneva, and they are often cheap.", "FlixBus et BlaBlaCar sont très pratiques pour aller dans d'autres villes et à Genève. C'est souvent pas cher."),
          L("With BlaBlaCar, you can take a bus or share a car ride (carpooling).", "Avec BlaBlaCar, vous pouvez prendre un bus ou partager une voiture (le covoiturage).")
        ],
        warn: L("Remember: if you cross a border, for example into Switzerland, bring your passport!", "Attention : vous passez la frontière (par exemple pour aller en Suisse) ? Prenez votre passeport !"),
        links: [
          { label: "SNCF Connect", url: "https://www.sncf-connect.com/" },
          { label: "Léman Express", url: "https://www.lemanexpress.com/" },
          { label: "FlixBus", url: "https://www.flixbus.fr/" },
          { label: "BlaBlaCar", url: "https://www.blablacar.fr/" }
        ],
        cross: [
          { tab: "trips", id: "trip-geneve", label: L("Day trip to Geneva", "Excursion à Genève") },
          { tab: "trips", id: "trip-lyon", label: L("Lyon", "Lyon") },
          { tab: "trips", id: "trip-chambery", label: L("Chambéry", "Chambéry") },
          { tab: "trips", id: "trip-chamonix", label: L("Chamonix", "Chamonix") }
        ]
      },
      {
        id: "plane", mode: "plane",
        title: L("Flights", "L'avion"),
        lede: L("The nearest airport is Geneva, in Switzerland, 45 km away.", "L'aéroport le plus proche est Genève, en Suisse. C'est à 45 km."),
        points: [
          L("To get there, take bus 272 (about 1 hour), FlixBus or BlaBlaCar.", "Pour aller à l'aéroport, prenez le bus 272 (environ 1 heure), FlixBus ou BlaBlaCar."),
          L("Private shuttles are also available, but they cost more.", "Il y a aussi des navettes, mais c'est plus cher."),
          L("Another option is Lyon Saint-Exupéry airport (about 2 hours away).", "Un autre aéroport : Lyon Saint-Exupéry (environ 2 heures).")
        ],
        airports: [
          { name: L("Geneva Airport", "Aéroport de Genève"), dist: L("45 km · Switzerland", "45 km · Suisse"), url: "https://www.gva.ch/" },
          { name: L("Lyon Saint-Exupéry"), dist: L("about 2 hours", "environ 2 heures"), url: "https://www.lyonaeroports.com/" }
        ],
        warn: L("Don't forget your passport! The currency in Switzerland is the Swiss franc (CHF).", "N'oubliez pas votre passeport ! L'argent en Suisse, c'est le franc suisse (CHF).")
      },
      {
        id: "bike", mode: "bike",
        title: L("Bikes", "Le vélo"),
        lede: L("Annecy is a great city for cycling, with lots of bike paths, for example around the lake.", "Annecy est une ville super pour le vélo. Il y a beaucoup de pistes cyclables, par exemple autour du lac."),
        points: [
          L("Vélonecy rents bikes to students by the week, month or year. The office is at the train station.", "Vélonecy loue des vélos aux étudiants pour une semaine, un mois ou une année. L'agence est à la gare."),
          L("Vélonecy 60 minutes offers electric bikes. Download the app and scan the QR code.", "Vélonecy 60 minutes : ce sont des vélos électriques. Téléchargez l'application et scannez le QR code.")
        ],
        safety: { label: L("Tips", "Conseils"), items: [L("a good lock", "un bon antivol"), L("lights in the evening", "des lumières le soir"), L("a helmet", "un casque")] },
        links: [{ label: "Vélonecy", url: "https://velonecy.com/" }],
        cross: [{ tab: "activities", id: "act-veloc-location-de-velo", label: L("Bike rental for a day (Véloc')", "Location de vélo à la journée (Véloc')") }]
      }
    ],
    recommend: [
      L("going to the Espace Sibra next to the station to buy the Oùra card and the annual student pass.", "d'aller à l'Espace Sibra, à côté de la gare. Là, achetez la carte Oùra et l'abonnement annuel pour les étudiants."),
      L("downloading the Sibra app.", "de télécharger l'application Sibra."),
      L("using Google Maps to find the right bus.", "d'utiliser Google Maps pour trouver le bon bus."),
      L("getting the Carte Avantage Jeune for trains.", "d'acheter la Carte Avantage Jeune pour le train."),
      L("taking FlixBus or BlaBlaCar to visit other cities.", "de prendre FlixBus ou BlaBlaCar pour visiter d'autres villes."),
      L("renting a bike from Vélonecy.", "de louer un vélo avec Vélonecy."),
      L("cycling around the lake. It is beautiful!", "de faire du vélo autour du lac. C'est très joli !"),
      L("always bringing your passport when you go to Switzerland.", "de toujours prendre votre passeport pour aller en Suisse.")
    ]
  };
})();
