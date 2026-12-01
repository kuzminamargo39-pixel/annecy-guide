/* Important Info — content from the Annecy Guide document (section by Robert).
   The document is in English; the French is a translation without new information.
   Every text field is { en, fr }. */
(function () {
  const L = (en, fr) => ({ en, fr: fr === undefined ? en : fr });
  const P = (src, w, h, en, fr) => ({ src: "img/info/" + src + ".webp", w, h, alt: L(en, fr) });

  window.INFO_DATA = {
    title: L("Important Information for Exchange Students in Annecy", "Informations importantes pour les étudiants en échange à Annecy"),
    labels: {
      official: L("Official information", "Informations officielles"),
      important: L("Important", "Important"),
      phrases: L("Useful French phrases", "Phrases utiles en français"),
      example: L("Example", "Exemple"),
      address: L("Address", "Adresse"),
      phone: L("Telephone", "Téléphone"),
      email: L("Email", "E-mail"),
      call: L("Call", "Appeler"),
      checklistHint: L("Tick what you already have — your list is saved on this device.", "Cochez ce que vous avez déjà — votre liste est enregistrée sur cet appareil."),
      done: L("ready", "prêt(s)")
    },
    sections: [
      {
        id: "emergency", icon: "phone",
        title: L("Emergency numbers", "Numéros d'urgence"),
        lede: L("Essential emergency contacts in France.", "Les numéros d'urgence essentiels en France."),
        numbers: [
          { n: "112", label: L("European emergency number", "Numéro d'urgence européen"), text: L("General emergencies.", "Urgences générales."), main: true },
          { n: "15", label: L("SAMU", "SAMU"), text: L("Medical emergencies.", "Urgences médicales.") },
          { n: "17", label: L("Police", "Police"), text: L("Crimes and immediate danger.", "Délits et danger immédiat.") },
          { n: "18", label: L("Fire brigade", "Pompiers"), text: L("Fires, accidents and rescue situations.", "Incendies, accidents et situations de secours.") },
          { n: "114", label: L("Emergency accessibility service", "Service d'urgence accessible"), text: L("For people who are deaf, hard of hearing or unable to speak.", "Pour les personnes sourdes, malentendantes ou qui ne peuvent pas parler.") }
        ],
        tipsTitle: L("Practical tips", "Conseils pratiques"),
        tips: [
          L("Save emergency numbers on your phone.", "Enregistrez les numéros d'urgence dans votre téléphone."),
          L("Keep your accommodation address accessible.", "Gardez l'adresse de votre logement à portée de main."),
          L("Explain your location clearly when calling emergency services.", "Expliquez clairement où vous êtes quand vous appelez les secours.")
        ],
        photos: [P("emergency-numbers", 800, 1528, "Official French poster listing the emergency numbers", "Affiche officielle des numéros d'urgence en France")],
        link: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33954"
      },
      {
        id: "insurance", icon: "card",
        title: L("Health insurance and the European Health Insurance Card", "Assurance maladie et carte européenne d'assurance maladie"),
        lede: L("Information for students who need medical care during their exchange.", "Informations pour les étudiants qui ont besoin de soins pendant leur échange."),
        items: [
          { label: L("European Health Insurance Card (EHIC)", "Carte européenne d'assurance maladie (CEAM)"), text: L("Allows eligible EU/EEA residents to access medically necessary state-provided healthcare during a temporary stay, under the applicable conditions.", "Permet aux résidents de l'UE/EEE éligibles d'accéder aux soins publics médicalement nécessaires pendant un séjour temporaire, selon les conditions applicables.") },
          { label: L("Travel insurance", "Assurance voyage"), text: L("Consider additional coverage for private healthcare, repatriation and other expenses not covered by the EHIC.", "Pensez à une couverture complémentaire pour les soins privés, le rapatriement et les autres frais non couverts par la CEAM.") },
          { label: L("Non-EU students", "Étudiants hors UE"), text: L("Check your country's insurance arrangements and French healthcare registration requirements.", "Vérifiez les accords d'assurance de votre pays et les conditions d'inscription à la sécurité sociale française.") },
          { label: L("Medical documents", "Documents médicaux"), text: L("Keep your insurance details and identification accessible.", "Gardez vos informations d'assurance et votre pièce d'identité à portée de main.") }
        ],
        important: L("The EHIC is not a substitute for comprehensive travel insurance.", "La CEAM ne remplace pas une assurance voyage complète."),
        photos: [P("ehic-card", 525, 393, "Sample European Health Insurance Card", "Exemple de carte européenne d'assurance maladie")],
        link: "https://www.ameli.fr/"
      },
      {
        id: "healthcare", icon: "cross",
        title: L("Healthcare and pharmacies", "Santé et pharmacies"),
        lede: L("How to find medical assistance in Annecy.", "Comment trouver de l'aide médicale à Annecy."),
        glossary: [
          { fr: "Pharmacie", text: L("Pharmacy for medicines and basic health advice.", "Pour les médicaments et les conseils de santé simples.") },
          { fr: "Médecin généraliste", text: L("General practitioner.", "Le médecin de famille.") },
          { fr: "Hôpital", text: L("Hospital.", "L'hôpital.") },
          { fr: "Pharmacie de garde", text: L("Pharmacy providing out-of-hours service.", "Pharmacie ouverte en dehors des horaires habituels.") }
        ],
        important: L("For medical emergencies, call 15 or 112.", "En cas d'urgence médicale, appelez le 15 ou le 112."),
        phrases: [
          { fr: "J'ai besoin d'un médecin.", en: "I need a doctor." },
          { fr: "Où est la pharmacie ?", en: "Where is the pharmacy?" },
          { fr: "Je ne me sens pas bien.", en: "I do not feel well." }
        ],
        photos: [P("hospital-annecy", 1200, 630, "Entrance sign of the Centre Hospitalier Annecy Genevois", "Panneau d'entrée du Centre Hospitalier Annecy Genevois")]
      },
      {
        id: "embassy", icon: "flag",
        title: L("Embassies and consular assistance", "Ambassades et assistance consulaire"),
        lede: L("What to do if you lose your passport or encounter a serious problem abroad.", "Que faire si vous perdez votre passeport ou si vous avez un problème grave à l'étranger."),
        tips: [
          L("Save the contact details of your country's embassy or consulate in France.", "Enregistrez les coordonnées de l'ambassade ou du consulat de votre pays en France."),
          L("If your passport is lost or stolen, contact your country's consular services.", "Si votre passeport est perdu ou volé, contactez les services consulaires de votre pays."),
          L("Report theft to the French police when appropriate.", "Signalez le vol à la police française si nécessaire."),
          L("Keep a digital copy of your passport in a secure location.", "Gardez une copie numérique de votre passeport dans un endroit sûr."),
          L("Remember that embassies generally cannot pay your personal expenses.", "Les ambassades ne peuvent généralement pas payer vos dépenses personnelles.")
        ],
        example: {
          name: L("Embassy of Finland in Paris", "Ambassade de Finlande à Paris"),
          address: "1 Place de Finlande, 75007 Paris",
          phone: "+33 1 44 18 19 20",
          email: "sanomat.par@formin.fi"
        },
        note: L("Students of other nationalities should consult their own embassy's official website.", "Les étudiants d'autres nationalités doivent consulter le site officiel de leur ambassade."),
        photos: [
          P("embassy", 1333, 2000, "Embassy building with a national flag on its façade", "Bâtiment d'une ambassade avec un drapeau sur la façade"),
          P("passport", 536, 373, "A passport on a table", "Un passeport sur une table")
        ],
        link: "https://www.diplomatie.gouv.fr/"
      },
      {
        id: "safety", icon: "shield",
        title: L("Personal safety", "Sécurité personnelle"),
        lede: L("Practical advice for living and studying in Annecy.", "Conseils pratiques pour vivre et étudier à Annecy."),
        tips: [
          L("Keep your valuables secure in crowded areas.", "Gardez vos objets de valeur en sécurité dans la foule."),
          L("Be aware of your surroundings when walking at night.", "Faites attention à ce qui vous entoure quand vous marchez la nuit."),
          L("Tell someone your plans before going hiking alone.", "Prévenez quelqu'un de vos plans avant de partir en randonnée seul(e)."),
          L("Check weather conditions before mountain activities.", "Vérifiez la météo avant les activités en montagne."),
          L("Carry enough water and wear appropriate footwear on mountain trails.", "Prenez assez d'eau et de bonnes chaussures sur les sentiers de montagne."),
          L("Follow local safety instructions around Lake Annecy and in the mountains.", "Respectez les consignes de sécurité locales autour du lac d'Annecy et en montagne.")
        ],
        important: L("If you are in immediate danger, call 112.", "Si vous êtes en danger immédiat, appelez le 112."),
        importantLabel: L("Emergency tip", "En cas d'urgence"),
        photos: [
          P("police-motorbikes", 1599, 1199, "Police officers with motorbikes by Lake Annecy", "Policiers à moto au bord du lac d'Annecy"),
          P("police-municipale", 2048, 1365, "Police municipale van", "Véhicule de la police municipale")
        ]
      },
      {
        id: "documents", icon: "check",
        title: L("Important documents checklist", "Liste des documents importants"),
        lede: L("Documents to prepare before travelling to France.", "Les documents à préparer avant de partir en France."),
        checklist: [
          L("Valid passport or national identity card.", "Passeport ou carte d'identité valide."),
          L("University acceptance letter.", "Lettre d'acceptation de l'université."),
          L("European Health Insurance Card, if eligible.", "Carte européenne d'assurance maladie, si vous y avez droit."),
          L("Travel insurance policy and emergency contact details.", "Contrat d'assurance voyage et contacts d'urgence."),
          L("Accommodation contract and home insurance documents, if applicable.", "Contrat de logement et assurance habitation, si nécessaire."),
          L("Copies of important documents stored securely.", "Copies des documents importants gardées en sécurité."),
          L("Emergency contact details for family or friends.", "Coordonnées d'urgence de la famille ou des amis.")
        ],
        important: L("Check the entry, residence and insurance requirements that apply to your nationality and length of stay.", "Vérifiez les conditions d'entrée, de séjour et d'assurance qui s'appliquent à votre nationalité et à la durée de votre séjour."),
        importantLabel: L("Before departure", "Avant le départ")
      }
    ]
  };
})();
