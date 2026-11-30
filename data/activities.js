/* Activities — additions from the Annecy Guide document (section by Ebba).
   The existing activities (lake, beaches, hiking, bikes, paragliding, castles) stay in index.html.
   Every text field is { en, fr }. */
window.ACTIVITIES_DATA = {
  ski: {
    title: { en: "⛷️ Ski resorts close by", fr: "⛷️ Stations de ski à proximité" },
    lede: {
      en: "Two resorts east of Annecy, reachable by car or by direct bus from the bus station.",
      fr: "Deux stations à l'est d'Annecy, accessibles en voiture ou en bus direct depuis la gare routière."
    },
    labels: {
      distance: { en: "Distance", fr: "Distance" },
      car: { en: "By car", fr: "En voiture" },
      bus: { en: "By bus", fr: "En bus" },
      passes: { en: "Ski passes", fr: "Forfaits" },
      season: { en: "Season & hours", fr: "Horaires et saison" },
      day: { en: "1 day", fr: "1 jour" },
      sixDays: { en: "6 days", fr: "6 jours" },
      busMore: { en: "All about buses in Transportation", fr: "Tout sur les bus dans Transport" }
    },
    items: [
      {
        id: "la-clusaz", name: "La Clusaz",
        img: "img/activities/la-clusaz.webp",
        alt: { en: "La Clusaz village lit up at dusk below snowy peaks", fr: "Le village de La Clusaz illuminé au crépuscule sous les sommets enneigés" },
        dayPrice: "56.50 €", sixDayPrice: "285 €",
        distance: { en: "About 32 km east of Annecy.", fr: "La station se trouve à environ 32 km à l'est d'Annecy." },
        car: {
          en: "The drive takes 35 to 45 minutes on the D909. Winter equipment (snow tyres or chains) is mandatory from 1 November to 31 March.",
          fr: "Le trajet dure 35 à 45 minutes par la route D909. Les équipements d'hiver (pneus neige ou chaînes) sont obligatoires du 1er novembre au 31 mars."
        },
        bus: {
          en: "Direct lines Y62 and Y63 leave from the Annecy bus station (gare routière) and reach La Clusaz in about one hour.",
          fr: "Les lignes directes Y62 et Y63 partent de la gare routière d'Annecy et arrivent à La Clusaz en une heure environ."
        }
      },
      {
        id: "le-grand-bornand", name: "Le Grand-Bornand",
        img: "img/activities/le-grand-bornand.webp",
        alt: { en: "Piste map of the Le Grand-Bornand ski area", fr: "Plan des pistes du domaine du Grand-Bornand" },
        dayPrice: "52 €", sixDayPrice: "260 €",
        passNote: {
          en: "Adult prices at the ticket office. Discounts of up to 50% are available when you book online.",
          fr: "Tarifs adulte en caisse. Des réductions allant jusqu'à 50 % sont disponibles en réservant en ligne."
        },
        distance: { en: "About 30 km east of Annecy.", fr: "La station se trouve à environ 30 km à l'est d'Annecy." },
        car: {
          en: "The drive takes 30 to 35 minutes on the D909. Winter equipment (snow tyres or chains) is mandatory from 1 November to 31 March.",
          fr: "Le trajet dure 30 à 35 minutes par la route D909. Les équipements d'hiver (pneus neige ou chaînes) sont obligatoires du 1er novembre au 31 mars."
        },
        bus: {
          en: "Direct lines Y62 and Y63 leave from the Annecy bus station (gare routière). The trip takes 60 to 70 minutes and costs about €5 to €8, ski equipment included.",
          fr: "Les lignes directes Y62 et Y63 partent de la gare routière d'Annecy (trajet de 60 à 70 minutes, environ 5 € à 8 € avec matériel de ski inclus)."
        },
        season: {
          en: "Open every day from 12 December 2026 to 11 April 2027, usually from 9:00 to 16:30 or 17:00.",
          fr: "Le domaine est ouvert tous les jours du 12 décembre 2026 au 11 avril 2027, généralement de 9h00 à 16h30 ou 17h00."
        }
      }
    ]
  }
};
