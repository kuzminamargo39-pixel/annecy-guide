/* Trips — content from the Annecy Guide document:
   Chamonix (Julia), Geneva, Lyon and Chambéry. Every text field is { en, fr }.
   Block types: "list", "steps", "places", "transport", "table", "stats", "tips", "festivals". */
(function () {
  const L = (en, fr) => ({ en, fr: fr === undefined ? en : fr });
  /* natural photo sizes, so photos can be shown whole (never cropped) */
  const DIM = {"chambery-chateau": [292, 218], "chambery-christmas": [304, 266], "chambery-train": [234, 178], "chambery-truffles": [204, 256], "chamonix-ice-cave": [768, 1024], "chamonix-mer-de-glace": [860, 640], "chamonix-montenvers-train": [1200, 767], "geneva-botanical-deer": [785, 523], "geneva-botanical-flamingos": [785, 523], "geneva-botanical-goats": [1200, 798], "geneva-botanical-greenhouse": [785, 523], "geneva-botanical-pond": [492, 406], "geneva-botanical-tropical": [768, 1024], "geneva-bourg-de-four": [800, 530], "geneva-flower-clock": [1000, 725], "geneva-jet-d-eau": [1200, 800], "geneva-maison-tavel": [511, 600], "geneva-st-pierre": [1200, 800], "lyon-map": [494, 619]};
  const P = (src, en, fr) => ({ src: "img/trips/" + src + ".webp", w: DIM[src][0], h: DIM[src][1], alt: L(en, fr) });

  window.TRIPS_DATA = {
    labels: {
      gettingThere: L("Getting there", "Y aller"),
      onThisPage: L("On this page", "Sur cette page"),
      transportLink: L("Buses, trains and cards in Transportation", "Bus, trains et cartes dans Transport"),
      oneWay: L("one way", "aller simple"),
      duration: L("Duration", "Durée"),
      price: L("Price", "Prix"),
      distance: L("Distance", "Distance"),
      elevation: L("Elevation gain", "Dénivelé positif"),
      type: L("Type", "Type"),
      start: L("Start", "Départ"),
      backToTop: L("Back to all trips", "Retour aux excursions"),
      from: L("from Annecy", "depuis Annecy")
    },
    items: [
      /* ------------------------------------------------------------------ */
      {
        id: "chamonix",
        name: "Chamonix-Mont-Blanc",
        kicker: L("1-day hiking trip", "Randonnée d'une journée"),
        cover: P("chamonix-montenvers-train", "Red Montenvers rack train climbing above the Mer de Glace valley", "Le train rouge du Montenvers au-dessus de la vallée de la Mer de Glace"),
        summary: L(
          "This guide explains how to organise a day trip from Annecy to Chamonix without a car. It includes transport information and the essential things to bring for a 5-hour hike in the French Alps.",
          "Ce guide explique comment organiser une excursion d'une journée d'Annecy à Chamonix sans voiture. Il comprend les informations de transport et l'essentiel à emporter pour une randonnée de 5 heures dans les Alpes françaises."
        ),
        quick: [
          { label: L("Travel", "Trajet"), value: L("≈ 1 h 30", "≈ 1 h 30") },
          { label: L("Bus fare", "Prix du bus"), value: L("7–15 € one way", "7–15 € aller simple") },
          { label: L("Hike", "Randonnée"), value: L("13 km · 5 h 32", "13 km · 5 h 32") }
        ],
        blocks: [
          {
            type: "transport", title: L("The journey", "Le trajet"),
            options: [
              { mode: "bus", name: L("Direct FlixBus / BlaBlaCar", "FlixBus / BlaBlaCar direct"),
                route: L("Annecy bus station (Gare Routière) → Chamonix", "Gare routière d'Annecy → Chamonix"),
                time: L("approx. 1 h 30", "environ 1 h 30"), price: L("7–15 € one way", "7–15 € aller simple") }
            ],
            note: L("Recommended: take an early bus, between 6:30 and 7:00 am.", "Conseil : prenez un bus tôt le matin, entre 6h30 et 7h00.")
          },
          {
            type: "stats", title: L("The hike: view of the Mer de Glace", "La randonnée : vue sur la Mer de Glace"),
            stats: [
              { k: "duration", value: "05:32" },
              { k: "distance", value: "13 km" },
              { k: "elevation", value: "859 m" },
              { k: "type", value: L("Round trip", "Aller-retour") }
            ],
            items: [
              L("Starting point: Chamonix train station.", "Point de départ : la gare de Chamonix."),
              L("Lunch break at the Mer de Glace viewpoint (souvenir shop, restaurant, hotel, etc.).", "Pause déjeuner au point de vue de la Mer de Glace (boutique de souvenirs, restaurant, hôtel, etc.)."),
              L("You can visit an ice cave by gondola and take the train back down.", "Possibilité de visiter une grotte de glace en télécabine et de redescendre en train.")
            ],
            link: { label: L("Route on Komoot", "Itinéraire sur Komoot"), url: "https://www.komoot.com/smarttour/28857703?tour_origin=smart_tour_search" },
            photos: [
              P("chamonix-mer-de-glace", "Viewing platform above the Mer de Glace glacier", "Belvédère au-dessus du glacier de la Mer de Glace"),
              P("chamonix-ice-cave", "Blue tunnel carved into the ice cave", "Tunnel bleu creusé dans la grotte de glace")
            ]
          },
          {
            type: "table", title: L("Montenvers – Mer de Glace tickets", "Billets Montenvers – Mer de Glace"),
            columns: [L("Ticket", "Billet"), L("Adult price", "Prix adulte")],
            rows: [
              [L("Complete visit (train + cable car + ice cave + Glaciorium)", "Visite complète (train + télécabine + grotte de glace + Glaciorium)"), "€49.70"],
              [L("Return train only", "Train aller-retour seul"), "€31.50"],
              [L("Train + return cable car (no cave)", "Train + télécabine aller-retour (sans grotte)"), "€42.30"]
            ]
          },
          {
            type: "list", style: "check", title: L("What you need to bring", "Ce qu'il faut emporter"),
            items: [
              L("1 waterproof jacket", "1 veste imperméable"),
              L("1 fleece", "1 polaire"),
              L("1 spare T-shirt and socks", "1 T-shirt et des chaussettes de rechange"),
              L("1.5–2 L water", "1,5–2 L d'eau"),
              L("Lunch and snacks", "Déjeuner et en-cas"),
              L("Sunglasses and sunscreen", "Lunettes de soleil et crème solaire"),
              L("Phone and power bank", "Téléphone et batterie externe"),
              L("Small first-aid kit", "Petite trousse de premiers secours"),
              L("ID, tickets and wallet", "Pièce d'identité, billets et portefeuille")
            ]
          }
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        id: "geneve",
        name: L("Geneva (Switzerland)", "Genève (Suisse)"),
        kicker: L("Day trip across the border", "Excursion de l'autre côté de la frontière"),
        cover: P("geneva-jet-d-eau", "The Jet d'Eau fountain on Lake Geneva with a yellow boat", "Le Jet d'Eau sur le lac Léman avec un bateau jaune"),
        summary: L(
          "Located in the French-speaking part of Switzerland, Geneva combines beautiful lakeside scenery, historic architecture, green spaces and interesting cultural attractions. It is also relatively easy and affordable to reach from Annecy, making it a good option for a weekend or free day.",
          "Située dans la partie francophone de la Suisse, Genève associe de beaux paysages au bord du lac, une architecture historique, des espaces verts et des attractions culturelles intéressantes. Elle est aussi assez facile et abordable à rejoindre depuis Annecy, ce qui en fait une bonne option pour un week-end ou un jour libre."
        ),
        quick: [
          { label: L("Travel", "Trajet"), value: L("≈ 1 h by FlixBus", "≈ 1 h en FlixBus") },
          { label: L("Bus fare", "Prix du bus"), value: L("≈ 6–10 € one way", "≈ 6–10 € aller simple") },
          { label: L("Currency", "Monnaie"), value: L("Swiss franc (CHF)", "Franc suisse (CHF)") }
        ],
        blocks: [
          {
            type: "transport", title: L("Getting there from Annecy", "Y aller depuis Annecy"),
            intro: L("One of the easiest ways to travel from Annecy to Geneva is by FlixBus.", "L'un des moyens les plus simples d'aller d'Annecy à Genève est le FlixBus."),
            options: [
              { mode: "bus", name: L("FlixBus"),
                route: L("Annecy → Geneva central bus station", "Annecy → gare routière centrale de Genève"),
                time: L("approx. 1 hour, depending on traffic", "environ 1 heure, selon la circulation"),
                price: L("usually €6–€10 one way if booked a few weeks in advance; prices can increase closer to the departure date", "en général 6 € à 10 € l'aller simple si vous réservez quelques semaines à l'avance ; les prix peuvent augmenter à l'approche du départ") }
            ],
            facts: [
              { label: L("Frequency", "Fréquence"), text: L("Several buses operate throughout the day, from morning until evening.", "Plusieurs bus circulent toute la journée, du matin au soir.") },
              { label: L("Arrival", "Arrivée"), text: L("The bus drops you off at Geneva's central bus station, close to the city centre and within walking distance of many attractions.", "Le bus vous dépose à la gare routière centrale de Genève, près du centre-ville et à distance de marche de nombreuses attractions.") }
            ]
          },
          {
            type: "places", title: L("Things to see and do", "À voir et à faire"),
            items: [
              {
                id: "botanical-garden", name: L("Geneva Botanical Garden (Jardin Botanique)", "Jardin botanique de Genève"),
                text: L("One of the best places to visit, especially if you enjoy nature. It is a very large botanical park with free admission and plenty to explore. You can discover:",
                        "L'un des meilleurs endroits à visiter, surtout si vous aimez la nature. C'est un très grand parc botanique, gratuit, avec beaucoup à explorer. Vous pourrez découvrir :"),
                bullets: [
                  L("A wide variety of plants, flowers and trees from different parts of the world.", "Une grande variété de plantes, de fleurs et d'arbres venus du monde entier."),
                  L("Large greenhouses containing tropical and exotic plants.", "De grandes serres abritant des plantes tropicales et exotiques."),
                  L("Different themed gardens and botanical collections.", "Différents jardins thématiques et collections botaniques."),
                  L("Animals such as deer, flamingos and goats.", "Des animaux comme des daims, des flamants roses et des chèvres."),
                  L("Beautiful walking paths and peaceful green spaces.", "De belles allées de promenade et des espaces verts paisibles.")
                ],
                more: L("The garden is approximately a 30-minute walk from the city centre, following the lakeside promenade. The walk itself is worth doing, as it offers lovely views of Lake Geneva and the surrounding mountains.",
                        "Le jardin se trouve à environ 30 minutes à pied du centre-ville, en suivant la promenade au bord du lac. La balade vaut à elle seule le détour, avec de belles vues sur le lac Léman et les montagnes alentour."),
                note: L("Admission to the outdoor garden is free. It is a great place to spend one to two hours, especially on a sunny day.",
                        "L'entrée du jardin extérieur est gratuite. C'est un endroit idéal pour passer une à deux heures, surtout par beau temps."),
                noteLabel: L("Practical information", "Infos pratiques"),
                photos: [
                  P("geneva-botanical-greenhouse", "Glass greenhouse in the Geneva Botanical Garden", "Serre en verre du Jardin botanique de Genève"),
                  P("geneva-botanical-deer", "Deer in their enclosure at the botanical garden", "Daims dans leur enclos au jardin botanique"),
                  P("geneva-botanical-flamingos", "Flamingos by a pond at the botanical garden", "Flamants roses au bord d'un bassin du jardin botanique"),
                  P("geneva-botanical-goats", "Goats resting on a log at the botanical garden", "Chèvres sur un tronc au jardin botanique"),
                  P("geneva-botanical-pond", "Water-lily pond under willow trees", "Bassin de nénuphars sous les saules"),
                  P("geneva-botanical-tropical", "Inside the tropical greenhouse", "À l'intérieur de la serre tropicale")
                ]
              },
              {
                id: "jet-d-eau", name: L("Jet d'Eau – Geneva's famous water fountain", "Le Jet d'Eau – la célèbre fontaine de Genève"),
                text: L("The Jet d'Eau is probably Geneva's most recognisable landmark. This enormous fountain shoots water approximately 140 metres into the air and can be seen from many parts of the city. It is located on Lake Geneva and is a great spot for photographs. You can walk along the lake, enjoy the views and get relatively close to the fountain via the lakeside pier when it is open.",
                        "Le Jet d'Eau est sans doute le monument le plus reconnaissable de Genève. Cette immense fontaine projette l'eau à environ 140 mètres de haut et se voit depuis de nombreux quartiers. Elle se trouve sur le lac Léman et c'est un super endroit pour les photos. Vous pouvez marcher le long du lac, profiter de la vue et vous approcher de la fontaine par la jetée lorsqu'elle est ouverte."),
                photos: [P("geneva-jet-d-eau", "The Jet d'Eau on Lake Geneva", "Le Jet d'Eau sur le lac Léman")]
              },
              {
                id: "old-town", name: L("Geneva Old Town (Vieille Ville)", "La Vieille Ville de Genève"),
                text: L("The Old Town is one of the most charming parts of Geneva. It has narrow cobblestone streets, historic buildings, little cafés, independent shops and beautiful squares. Some highlights include:",
                        "La Vieille Ville est l'un des quartiers les plus charmants de Genève : ruelles pavées, bâtiments historiques, petits cafés, boutiques indépendantes et belles places. Quelques incontournables :"),
                highlights: [
                  { name: L("Place du Bourg-de-Four"), text: L("A picturesque historic square surrounded by cafés and restaurants.", "Une place historique pittoresque entourée de cafés et de restaurants."),
                    photo: P("geneva-bourg-de-four", "Colourful old houses along the water in Geneva", "Vieilles maisons colorées au bord de l'eau à Genève") },
                  { name: L("St. Pierre Cathedral", "Cathédrale Saint-Pierre"), text: L("An impressive cathedral with a long history. You can also climb its towers for panoramic views of Geneva (paid admission for the towers).", "Une cathédrale impressionnante, riche d'une longue histoire. Vous pouvez aussi monter dans ses tours pour une vue panoramique sur Genève (accès payant aux tours)."),
                    photo: P("geneva-st-pierre", "Columned façade of St. Pierre Cathedral", "Façade à colonnes de la cathédrale Saint-Pierre") },
                  { name: L("Maison Tavel"), text: L("A historic house that hosts exhibitions about Geneva's history.", "Une maison historique qui accueille des expositions sur l'histoire de Genève."),
                    photo: P("geneva-maison-tavel", "Stone façade and turret of Maison Tavel", "Façade en pierre et tourelle de la Maison Tavel") }
                ]
              },
              {
                id: "flower-clock", name: L("The Flower Clock (L'Horloge Fleurie)", "L'Horloge fleurie"),
                text: L("Located in the English Garden (Jardin Anglais), the Flower Clock is another famous Geneva landmark. It is a large working clock decorated with seasonal flowers, representing the city's long tradition of watchmaking. The garden itself is a pleasant place to relax, enjoy the lake views or take a short break. It is free to visit and only a few minutes from the Jet d'Eau.",
                        "Située dans le Jardin Anglais, l'Horloge fleurie est un autre symbole de Genève. C'est une grande horloge qui fonctionne, décorée de fleurs de saison, en hommage à la longue tradition horlogère de la ville. Le jardin est un endroit agréable pour se détendre, profiter de la vue sur le lac ou faire une pause. L'accès est gratuit, à quelques minutes du Jet d'Eau."),
                photos: [P("geneva-flower-clock", "The Flower Clock in the English Garden", "L'Horloge fleurie au Jardin Anglais")]
              }
            ]
          },
          {
            type: "tips", title: L("Practical tips and things to know", "Conseils pratiques et choses à savoir"),
            items: [
              { label: L("Currency", "Monnaie"), text: L("Switzerland uses Swiss francs (CHF), not euros. Some shops accept euros, but the exchange rate may not be favourable.", "La Suisse utilise le franc suisse (CHF), pas l'euro. Certains commerces acceptent les euros, mais le taux de change peut être défavorable.") },
              { label: L("Food", "Repas"), text: L("Restaurants in Geneva can be quite expensive. If you want to save money, supermarkets such as Migros and Coop are good options for sandwiches, snacks and drinks.", "Les restaurants de Genève peuvent être assez chers. Pour économiser, les supermarchés comme Migros et Coop sont de bonnes options pour les sandwichs, en-cas et boissons.") },
              { label: L("Language", "Langue"), text: L("French is the main language spoken in Geneva, but English is widely understood, especially in tourist areas.", "Le français est la langue principale à Genève, mais l'anglais est largement compris, surtout dans les zones touristiques.") },
              { label: L("Transport", "Transports"), text: L("The city centre is relatively easy to explore on foot. Public transport is available if you want to visit places further away.", "Le centre-ville se visite assez facilement à pied. Les transports publics permettent d'aller plus loin.") },
              { label: L("Weather", "Météo"), text: L("Bring comfortable walking shoes and check the weather forecast before travelling. The lakeside can be quite windy.", "Prévoyez des chaussures confortables et consultez la météo avant de partir. Le bord du lac peut être assez venteux.") },
              { label: L("Planning", "Organisation"), text: L("Check the opening hours of museums and attractions beforehand. The botanical garden is open every day and has free admission, but its greenhouses close earlier than the outdoor garden.", "Vérifiez à l'avance les horaires des musées et attractions. Le jardin botanique est ouvert tous les jours et gratuit, mais ses serres ferment plus tôt que le jardin extérieur.") },
              { label: L("Jet d'Eau"), text: L("The fountain does not operate continuously throughout the year and can close for maintenance or bad weather. Check its status before visiting.", "La fontaine ne fonctionne pas toute l'année en continu et peut être arrêtée pour entretien ou mauvais temps. Vérifiez son état avant d'y aller.") }
            ]
          }
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        id: "lyon",
        name: "Lyon",
        kicker: L("France's gastronomic capital", "Capitale française de la gastronomie"),
        cover: P("lyon-map", "Illustrated map of Lyon with its two rivers and landmarks", "Carte illustrée de Lyon avec ses deux fleuves et ses monuments"),
        coverFit: "contain",
        summary: L(
          "Old Lyon, Fourvière Hill, the rivers and parks, Croix-Rousse — and some of the best food in France, about 1.5 hours away by train.",
          "Le Vieux-Lyon, la colline de Fourvière, les fleuves et les parcs, la Croix-Rousse — et l'une des meilleures cuisines de France, à environ 1 h 30 en train."
        ),
        quick: [
          { label: L("Train", "Train"), value: L("1.5 h · ≈ 24 €", "1 h 30 · ≈ 24 €") },
          { label: L("Bus", "Bus"), value: L("2–2.5 h · 8–15 €", "2 h–2 h 30 · 8–15 €") },
          { label: L("Car", "Voiture"), value: L("1–1.5 h", "1 h–1 h 30") }
        ],
        blocks: [
          {
            type: "transport", title: L("Travel", "Y aller"),
            options: [
              { mode: "train", name: L("Train", "Train"), route: L("Annecy station directly to Lyon Part-Dieu or Lyon Perrache", "Gare d'Annecy directement jusqu'à Lyon Part-Dieu ou Lyon Perrache"), time: L("1.5 hours", "1 h 30"), price: L("around €24", "environ 24 €") },
              { mode: "bus", name: L("Bus — FlixBus / BlaBlaCar Bus", "Bus — FlixBus / BlaBlaCar Bus"), route: L("Regular, budget-friendly connections between Annecy bus station and Lyon", "Liaisons régulières et économiques entre la gare routière d'Annecy et Lyon"), time: L("2–2.5 hours", "2 h–2 h 30"), price: L("€8 to €15", "8 € à 15 €") },
              { mode: "car", name: L("Car", "Voiture"), route: L("Note that tolls in France can be very expensive.", "Attention : les péages en France peuvent être très chers."), time: L("1–1.5 hours", "1 h–1 h 30") }
            ]
          },
          {
            type: "list", style: "numbered", title: L("Activities", "Activités"),
            items: [
              L("Stroll through Old Lyon (Vieux-Lyon)", "Flâner dans le Vieux-Lyon"),
              L("Discover Fourvière Hill and its Roman history", "Découvrir la colline de Fourvière et son histoire romaine"),
              L("Enjoy France's gastronomic capital", "Profiter de la capitale française de la gastronomie"),
              L("Relax by the rivers and in the parks", "Se détendre au bord des fleuves et dans les parcs"),
              L("Explore Croix-Rousse and its silk-making heritage", "Explorer la Croix-Rousse et son héritage de la soie")
            ]
          },
          {
            type: "food", title: L("Food options", "Où et quoi manger"),
            dishesLabel: L("Local food", "Spécialités locales"),
            dishes: ["Quenelle de Brochet Sauce Nantua", "Salade Lyonnaise", "Saucisson Chaud Lyonnais", "Tablier de Sapeur", "Andouillette", "Tarte aux Pralines Roses"],
            restaurantsLabel: L("Popular restaurants", "Restaurants populaires"),
            restaurants: [
              { name: "Daniel & Denise Saint Jean", text: L("Exceptional pâté en croûte.", "Pâté en croûte exceptionnel.") },
              { name: "Restaurant Le Musée", text: L("Homemade brioche sausage with pistachio (brioché saucisson pistache maison).", "Brioché saucisson pistache maison.") },
              { name: "La Meunière", text: L("Famous salad trolley with local charcuterie.", "Célèbre chariot à salades avec charcuterie locale.") }
            ]
          },
          {
            type: "festivals", title: L("Key dates and festivals", "Dates clés et festivals"),
            items: [
              { name: "Festival Écrans Mixtes", when: L("Early to mid-March", "Début à mi-mars"), text: L("A prominent queer film festival showcasing independent cinema, retrospectives and guest filmmakers across various venues in Lyon.", "Un grand festival de cinéma queer : cinéma indépendant, rétrospectives et cinéastes invités dans différents lieux de Lyon.") },
              { name: "Quais du Polar", when: L("Early April", "Début avril"), text: L("One of Europe's largest crime-fiction and detective-novel festivals, bringing together international authors, public debates, film screenings and investigations across the city.", "L'un des plus grands festivals de romans policiers d'Europe : auteurs internationaux, débats publics, projections et enquêtes à travers la ville.") },
              { name: "Nuits Sonores", when: L("May", "Mai"), text: L("A massive, internationally acclaimed electronic music and independent culture festival held over several days in spring, taking over industrial heritage sites, warehouses and urban spaces across Lyon.", "Un immense festival de musique électronique et de culture indépendante, reconnu internationalement, qui investit pendant plusieurs jours au printemps des sites industriels, entrepôts et espaces urbains de Lyon.") },
              { name: "Lyon Street Food Festival", when: L("June", "Juin"), text: L("A celebration of global street food culture featuring top guest chefs, cooking workshops, indie concerts and food trucks.", "Une fête de la street food du monde entier : grands chefs invités, ateliers de cuisine, concerts indé et food trucks.") },
              { name: "Lyon BD Festival", when: L("June", "Juin"), text: L("A major comic book festival featuring live drawing performances, exhibitions and meetings with prominent European and international comic artists.", "Un grand festival de bande dessinée : dessin en direct, expositions et rencontres avec des auteurs européens et internationaux reconnus.") }
            ]
          }
        ]
      },

      /* ------------------------------------------------------------------ */
      {
        id: "chambery",
        name: "Chambéry",
        kicker: L("Historic capital of Savoy", "Capitale historique de la Savoie"),
        cover: P("chambery-chateau", "Château des Ducs de Savoie lit up at night", "Le château des Ducs de Savoie illuminé la nuit"),
        summary: L(
          "Elephants without bums, a castle with one of Europe's largest musical bells, a free museum of Alpine life, a Christmas market — and the town where the chocolate truffle was invented.",
          "Des éléphants sans derrière, un château avec l'un des plus grands carillons d'Europe, un musée gratuit sur la vie alpine, un marché de Noël — et la ville où la truffe en chocolat a été inventée."
        ),
        quick: [
          { label: L("TER train", "Train TER"), value: L("40–50 min", "40–50 min") },
          { label: L("Bus", "Bus"), value: L("FlixBus / BlaBlaCar Bus", "FlixBus / BlaBlaCar Bus") }
        ],
        blocks: [
          {
            type: "transport", title: L("How to get to Chambéry from Annecy", "Comment aller à Chambéry depuis Annecy"),
            options: [
              { mode: "train", name: L("The TER train", "Le train TER"), route: L("Direct regional trains run frequently between Gare d'Annecy and Gare de Chambéry.", "Des trains régionaux directs circulent fréquemment entre la gare d'Annecy et la gare de Chambéry."), time: L("about 40 to 50 minutes", "environ 40 à 50 minutes"),
                extra: L("If you are under 26, you receive discounts using the Carte Avantage Jeune.", "Si vous avez moins de 26 ans, vous bénéficiez de réductions avec la Carte Avantage Jeune.") },
              { mode: "bus", name: L("Regional buses (FlixBus or BlaBlaCar Bus)", "Bus régionaux (FlixBus ou BlaBlaCar Bus)"), route: L("Similar to the train service, but sometimes even cheaper and faster.", "Similaires au train, mais parfois encore moins chers et plus rapides.") }
            ],
            photos: [P("chambery-train", "Blue and white TER regional train at a station below the mountains", "Train régional TER bleu et blanc en gare, au pied des montagnes")]
          },
          {
            type: "places", title: L("Fun things to experience in Chambéry", "À découvrir à Chambéry"),
            compact: true,
            items: [
              { id: "fontaine-des-elephants", name: L("Fontaine des Éléphants"), text: L("The famous meeting point called “Les quatre sans-culs”, meaning that the elephants do not have bums.", "Le célèbre point de rendez-vous surnommé « Les quatre sans-culs », car les éléphants n'ont pas de derrière.") },
              { id: "chateau-des-ducs", name: L("Château des Ducs de Savoie"), text: L("Fortress and palace complex right in the city centre. Its medieval tower holds one of the largest musical bells in Europe (it rings on Saturdays).", "Ensemble de forteresse et de palais en plein centre-ville. Sa tour médiévale abrite l'un des plus grands carillons d'Europe (il sonne le samedi)."),
                photos: [P("chambery-chateau", "Château des Ducs de Savoie lit up at night", "Le château des Ducs de Savoie illuminé la nuit")] },
              { id: "place-saint-leger", name: L("Place Saint-Léger"), text: L("The vibrant, colourful pedestrian old town, with beautiful courtyards.", "Le cœur piéton de la vieille ville, coloré et animé, avec de belles cours intérieures.") },
              { id: "musee-savoisien", name: L("Musée Savoisien"), text: L("Located in a former Franciscan monastery, the museum is completely free to enter. It offers a look into Alpine culture, regional history and mountain life.", "Installé dans un ancien couvent franciscain, le musée est entièrement gratuit. Il présente la culture alpine, l'histoire régionale et la vie en montagne.") }
            ]
          },
          {
            type: "festivals", title: L("Seasonal events to attend", "Événements de saison"),
            items: [
              { name: "Salon des Vins et Saveurs des Terroirs", when: L("November", "Novembre"), text: L("Features over 30 regional food and wine producers, with DJ events and popular foods like moules-frites or boîte chaude.", "Plus de 30 producteurs régionaux de vins et de produits du terroir, avec des soirées DJ et des plats populaires comme les moules-frites ou la boîte chaude.") },
              { name: L("Chambéry Christmas Market", "Marché de Noël de Chambéry"), when: L("From late November", "Dès fin novembre"), text: L("The old town fills with wooden chalets, string lights, and vendors selling artisan gifts, roasted chestnuts and mulled wine.", "La vieille ville se remplit de chalets en bois, de guirlandes lumineuses et de stands d'artisanat, de marrons chauds et de vin chaud."),
                photo: P("chambery-christmas", "Christmas market stalls under string lights in Chambéry's old town", "Chalets du marché de Noël sous les guirlandes dans la vieille ville de Chambéry") }
            ]
          },
          {
            type: "places", title: L("Nature & day trips", "Nature & excursions"),
            compact: true,
            items: [
              { id: "lac-du-bourget", name: L("Lac du Bourget & Aix-les-Bains"), text: L("Just 10–15 minutes north of Chambéry, it is France's largest and deepest natural lake. Annecy's lake is quite manicured with residents, but Lac du Bourget is wider, less touristy and surrounded by mountains.", "À seulement 10–15 minutes au nord de Chambéry, c'est le plus grand et le plus profond lac naturel de France. Le lac d'Annecy est très aménagé et habité, alors que le lac du Bourget est plus large, moins touristique et entouré de montagnes.") },
              { id: "croix-du-nivolet", name: L("La Croix du Nivolet"), text: L("The giant cross that towers over the cliff above Chambéry.", "La croix géante qui domine la falaise au-dessus de Chambéry.") }
            ]
          },
          {
            type: "places", title: L("Local Savoyard cuisine", "Cuisine savoyarde locale"),
            compact: true,
            items: [
              { id: "vermouth", name: L("The vermouth tradition", "La tradition du vermouth"), text: L("Chambéry is famous for its local production of vermouth — stop by a local café to try Dolin, the local brand.", "Chambéry est réputée pour sa production locale de vermouth : arrêtez-vous dans un café pour goûter le Dolin, la marque locale.") },
              { id: "truffe", name: L("The chocolate truffle", "La truffe en chocolat"), text: L("The chocolate truffle was invented in Chambéry in December 1895. Visit a local chocolaterie in the old town to try the authentic local truffle.", "La truffe en chocolat a été inventée à Chambéry en décembre 1895. Passez dans une chocolaterie de la vieille ville pour goûter l'authentique truffe locale."),
                photos: [P("chambery-truffles", "Chocolate truffles dusted with cocoa in a bowl", "Truffes au chocolat roulées dans le cacao")] },
              { id: "halles", name: L("Les Halles de Chambéry"), text: L("From Tuesday to Sunday morning you can buy local cheese, sausages and more straight from regional farmers, at cheap prices.", "Du mardi au dimanche matin, achetez fromages, saucisses et autres produits locaux directement auprès des producteurs de la région, à petits prix.") }
            ]
          }
        ]
      }
    ]
  };
})();
