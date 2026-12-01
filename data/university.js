/* University — content from the Annecy Guide document (section by Elias).
   The document is in French; the English is a translation without new information.
   The BOOST week and the WIN weekend from this part of the document are on the Welcome Events tab. */
(function () {
  const L = (en, fr) => ({ en, fr: fr === undefined ? en : fr });

  window.UNIVERSITY_DATA = {
    lede: L("Who to contact, where to eat, where to see a doctor and how to join university sports.",
            "Qui contacter, où manger, où voir un médecin et comment s'inscrire au sport à l'université."),
    labels: {
      email: L("Email", "E-mail"),
      call: L("Call", "Appeler"),
      hours: L("Opening hours", "Horaires"),
      price: L("Hot full meal", "Repas chaud complet"),
      where: L("Where", "Où"),
      welcome: L("Before the semester: French BOOST week and the WIN integration weekend", "Avant le semestre : semaine French BOOST et week-end d'intégration WIN")
    },
    sections: [
      {
        id: "contacts", icon: "people",
        title: L("Contacts and international office", "Contacts et bureau international"),
        people: [
          { name: "Carole Cretinon", role: L("Programme coordinator", "Coordinatrice du programme"),
            email: "carole.cretinon@univ-smb.fr", phone: "04 50 09 23 38", tel: "+33450092338" },
          { name: "Anaïs Baverel", role: L("IIBM secretary — answers your practical questions", "Secrétaire de l'IIBM — elle répond à vos questions pratiques"),
            email: "anais.baverel@univ-smb.fr" }
        ],
        office: {
          name: L("International Office (International Learning Center)", "Bureau international (International Office ou International Learning Center)"),
          room: "A262",
          text: L("Do you have a question? Go to the International Office. It also issues certificates.",
                  "Vous avez une question ? Allez au bureau international. Il donne aussi les certificats.")
        }
      },
      {
        id: "eat", icon: "food",
        title: L("Eating", "Manger"),
        ru: {
          name: L("University restaurant (RU)", "Restaurant universitaire (RU)"),
          address: "3 chemin de Bellevue",
          price: "1 €",
          hours: L("Monday to Friday, 11:30–13:30", "Du lundi au vendredi, de 11h30 à 13h30")
        },
        izly: {
          text: L("You pay with Izly, the student payment app. Activate Izly on izly.fr before your first meal.",
                  "Vous payez avec Izly. C'est l'application de paiement des étudiants. Activez Izly sur izly.fr avant votre premier repas."),
          url: "https://www.izly.fr"
        },
        cafeteria: {
          name: L("IUT cafeteria", "Cafétéria de l'IUT"),
          text: L("Sandwiches and pasta boxes.", "Sandwichs et pasta box."),
          hours: L("8:00–10:30 and 11:20–14:00", "8h–10h30 et 11h20–14h")
        },
        busy: L("Between 12:00 and 13:00 it is very busy.", "Entre 12h et 13h, il y a beaucoup de monde.")
      },
      {
        id: "health", icon: "cross",
        title: L("Health", "Santé"),
        text: L("The Student Health Service (Service de Santé Étudiante) is on the first floor of building H. Consultations are free and confidential. There is a doctor, a nurse and a psychologist.",
                "Le Service de Santé Étudiante est au premier étage du bâtiment H. Les consultations sont gratuites et confidentielles. Il y a un médecin, une infirmière et une psychologue."),
        phone: "04 50 09 24 90", tel: "+33450092490",
        email: "contact-sse.annecy@univ-smb.fr",
        ehic: L("If you come from the European Union, bring your European Health Insurance Card.", "Si vous venez de l'Union européenne, apportez votre carte européenne d'assurance maladie."),
        emergency: L("In an emergency, call 15 or 112.", "En cas d'urgence, appelez le 15 ou le 112.")
      },
      {
        id: "sport", icon: "sport",
        title: L("Sport", "Sport"),
        text: L("The Sports Service offers about 20 activities in Annecy. Your first activities are free.",
                "Le Service des Sports propose environ 20 activités à Annecy. Vos premières activités sont gratuites."),
        register: L("Sign up on “Mon espace sport” with your university login.", "Vous vous inscrivez sur « Mon espace sport » avec votre identifiant de l'université."),
        date: L("Registration opens in early September (3 September at 13:00 in 2026). Places go fast, so sign up straight away.",
                "Les inscriptions commencent début septembre (le 3 septembre à 13h en 2026). Les places partent vite, alors inscrivez-vous tout de suite."),
        stats: [
          { value: "≈ 20", label: L("activities", "activités") },
          { value: L("Free", "Gratuit"), label: L("first activities", "premières activités") },
          { value: L("3 Sept", "3 sept."), label: L("13:00 · registration (2026)", "13h · inscriptions (2026)") }
        ],
        link: { label: L("Mon espace sport"), url: "https://mon-espace-service-sports.univ-smb.fr/" }
      }
    ]
  };
})();
