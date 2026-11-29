/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Antoine Haddad",
  title: "Salut ! Moi c'est Antoine",
  subTitle: emoji(
    "Créateur en médias interactifs et technicien en conception électronique et physique. Je conçois des installations et des expériences qui relient le matériel, l'électronique et le numérique."
  ),
  resumeLink:
    "https://drive.google.com/file/d/116JxhRz4-QbetxNSBccV4lgUHZ5Ry1Wn/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/YourAntidote",
  linkedin: "https://www.linkedin.com/in/antoine-haddad16/",
  gmail: "Antoine_Haddad1@yahoo.ca",

  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "À propos",
  subTitle:
    "Étudiant de troisième année au baccalauréat en communication (création médias – médias interactifs) à l'UQAM, je combine intégration multimédia, programmation et fabrication matérielle :",

  skills: [
    emoji(
      "⚡ Ma principale force réside dans la conception électronique et physique : câblage, soudage, assemblage de boîtiers, capteurs, microcontrôleurs (Arduino/ESP32) et structures sur mesure"
    ),
    emoji(
      "🎛️ Développement d'installations interactives reliant le monde physique au numérique (communication réseau OSC/MQTT, TouchDesigner, son et vidéo)"
    ),
    emoji(
      "🚀 Passionné par le divertissement interactif, je cherche à rejoindre une équipe créative pour concevoir des expériences immersives et engageantes"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab  fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Unity",
      fontAwesomeClassname: "fas unity"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Université du Québec à Montréal - Montréal",
      logo: require("./assets/images/logo-uqam.jpg"),
      subHeader: "Communication (création médias - médias interactifs)",
      duration: "Septembre 2024 - Avril 2027"
    },
    {
      schoolName: "Cégep Montmorency - Laval",
      logo: require("./assets/images/logo-college-montmorency.png"),
      subHeader: "Diplômé en Techniques d'intégration multimédia",
      duration: "Août 2021 - Mai 2024"
    },
    {
      schoolName: "Collège de Maisonneuve - Montréal",
      logo: require("./assets/images/logo-college-maisonneuve.png"),
      subHeader:
        "Étude en technique des systèmes ordinés (Technologie du génie électrique)",
      duration: "Août 2019 - Mai 2021"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, // Passe à true quand tu veux afficher la section
  experience: [
    {
      Stack: "Fabrication & assemblage physique",
      progressPercentage: "90%"
    },
    {
      Stack: "Conception électronique",
      progressPercentage: "80%"
    },
    {
      Stack: "Programmation",
      progressPercentage: "70%"
    },
    {
      Stack: "Conception 3D",
      progressPercentage: "60%"
    },
    {
      Stack: "Conception sonore",
      progressPercentage: "40%"
    },
    {
      Stack: "Conception vidéo",
      progressPercentage: "30%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Technicien d'atelier",
      company: "Innovation CR34TE - Laval",
      companylogo: require("./assets/images/logo-cr34te.png"),
      date: "Juin 2025 – Aujourd'hui",
      desc: "Assemblage, fabrication et entretien d'équipements d'éclairage et de contrôle scénique en atelier.",
      descBullets: [
        "Assemblage de boîtiers de contrôle d'éclairage étanches (blocs d'alimentation, connecteurs Wago, porte-fusibles et étanchéité au silicone)",
        "Soudage et fabrication de câbles spécialisés (U-Ground, DMX, True1, Chogori, Cat-5e/6, etc.)",
        "Assemblage de composants électroniques et préparation de produits destinés à la vente",
        "Nettoyage, diagnostic et réparation d'appareils scéniques",
        "Nettoyage et réparation d’appareils"
      ]
    },
    {
      role: "Équipe de construction et électronique",
      company: "Escaparium inc. - Laval",
      companylogo: require("./assets/images/logo-escape.png"),
      date: "Juin 2023 – Juin 2025",
      desc: "Construction de salles d'évasion au sein d'une équipe.",
      descBullets: [
        "Assemblage de structures en bois",
        "Soudage électronique et programmation",
        "Conception 3D et impression 3D",
        "Installation d’appareils électroniques (microphones, haut-parleurs, lumières, projecteurs et caméras de surveillance)"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Mes projets",
  subtitle: "Mes meilleurs projets interactifs jusqu'à ce jour !",
  projects: [
    {
      image: require("./assets/images/img14.jpg"),
      projectName: "Voiture",
      projectDesc:
        "Petit véhicule motorisé naviguant sur une table avec rebords et tracés de marqueurs effaçables. Deux capteurs de distance évitent les obstacles, tandis qu'un capteur de couleur envoie un signal sans fil à un second ESP32 sous la table pour déclencher des sons via huit relais, moteurs et solénoïdes sur divers objets.",
      technology: "C#, OSC, ESP32, ToF Distance, TCS3200.",
      footerLink: [
        {
          name: "Voiture - Youtube",
          url: "https://youtube.com/shorts/lbJhwB5Z5Ys"
        },
        {
          name: "Table - Youtube",
          url: "https://youtube.com/shorts/uMcdq9jU95o"
        }
      ]
    },
    {
      image: require("./assets/images/main.png"),
      projectName: "Coup de Main ",
      projectDesc:
        "Une main en plastique équipée d'un capteur MPU6050 reproduit ses mouvements en temps réel dans Unity. L'utilisateur peut faire voler des balles dans une maison, lancer des objets depuis un rocher ou renverser les rayons d'un supermarché.",
      technology: "C#, Max 8, OSC, Unity, MPU6050.",
      footerLink: [
        {
          name: "Coup de Main - Youtube",
          url: "https://www.youtube.com/watch?v=hsqChgZUr-U"
        }
      ]
    },
    {
      image: require("./assets/images/crystal.png"),
      projectName: "Crystal",
      projectDesc:
        "Performance musicale en temps réel jouée à l'aide de capteurs de distance ToF. Un capteur module l'octave d'un son cristallin tandis que l'autre ajuste la fréquence de pulsation de son LFO.",
      role: "Rôle: Codeur Arduino et communication entre le microcontrôleur et VCV Rack via le réseau (Open Sound Control).",
      technology: "Abelton, VCV Rack, ESP32, ToF Distance, Max 8.",
      footerLink: [
        {
          name: "Crystal (Projet Final AUT 2024) - Youtube",
          url: "https://www.youtube.com/watch?v=RKzFoH_a_E8"
        }
      ]
    },
    {
      image: require("./assets/images/Sonalux.png"),
      projectName: "Crystal",
      projectDesc:
        "Sonalux est le projet de fin de DEC que j'ai réalisé avec trois autres coéquipiers. Nous avons mis en commun nos trois années d'apprentissage pour créer une œuvre d'interaction audiovisuelle.",
      role: "Rôle: Installateur de l'espace, codeur Arduino et communication entre les microcontrôleurs et l'ordinateur via le réseau (Open Sound Control).",
      technology: "TouchDesigner, Triple projection, Microcontrôleur, Arduino.",
      footerLink: [
        {
          name: "Sonalux - Youtube",
          url: "https://youtu.be/u8Pi4Thq9Vk"
        },
        {
          name: "Sonalux - Github",
          url: "https://github.com/Sonalux2024/Sonalux"
        }
      ]
    },
    {
      image: require("./assets/images/Signature.jpg"),
      projectName: "Showcase",
      projectDesc: "Compilation de projets personnels et collégiaux réalisés de 2021 à 2024 autour de l'interactivité, de l'audiovisuel et de l'électronique.",
      footerLink: [
        {
          name: "Showcase - Youtube",
          url: "https://www.youtube.com/watch?v=-SxqlomsQM0"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/telephone.png"),
      projectName: "Télephone",
      projectDesc:
        "Énigme de salle d'évasion intégrée à un ancien téléphone filaire relié à un Arduino. Lorsqu'un joueur compose la bonne séquence de touches, le combiné émet une série de bips servant d'indice pour la suite du jeu.",
      technology: "C#, Arduino Mega, Adafruit MP3 Player .",
      footerLink: [
        {
          name: "Téléphone - Youtube Shorts",
          url: "https://youtube.com/shorts/rpLcdMGlJWg"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/telecommande.png"),
      projectName: "Télécommande Projo",
      projectDesc:
        "Télécommande connectée basée sur un Arduino Wi-Fi et des diodes IR pour allumer ou éteindre un ancien projecteur à distance selon la progression du jeu. Cela permet d'afficher un indice au bon moment tout en préservant la durée de vie de la lampe.",
      technology: "C#, Arduino D1 Wifi, IR.",
      footerLink: [
        {
          name: "Télécommande Projo - Youtube Shorts",
          url: "https://www.youtube.com/watch?v=hM7xwQ49NBo"
        }
        //  you can add extra buttons here.
      ]
    }
    /*    
    {
      image: require("./assets/images/GuessWhoLoL.png"),
      projectName: "GuessWhoLoL",
      projectDesc:
        "GuessWhoLoL est un mini-jeu que j'ai développé dans mon temps libre. Avec mes compétences en langages web, j'ai inséré les informations de tous les personnages fictifs du jeu vidéo 'League of Legends'. En utilisant des listes à cocher dans la barre à navigation et de quelques amis, mon site privé est devenu un mini-jeu inspiré du jeu de société 'Qui Est-ce?'.",
      technology: "Languages: HTML5, CSS, JavaScript.",
      footerLink: [
        {
          name: "GuessWhoLoL",
          url: "https://yourantidote.github.io/GuessWhoLoL/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/rift.png"),
      projectName: "Item's Rift",
      projectDesc:
        "Item's Rift est un jeu-quiz que j'ai développé en utilisant des langages web à des fins personnelles. Ce quiz est basé sur l'univers du jeu vidéo 'League of Legends'. (Saison 13)",
      technology: "Languages: HTML5, CSS, JavaScript.",
      footerLink: [
        {
          name: "Item's Rift",
          url: "https://yourantidote.github.io/Items_Rift/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/cristal.webp"),
      projectName: "Cristal",
      projectDesc:
        "Cristal est un projet à la fois visuel et auditif, où chaque membre de l'équipe avait pour mission de créer une composante en 3D et de l'animer.",
      role: "Rôle: Modélisateur 3D, animateur 3D, monteur vidéo et sonore",
      technology: "Technologie: Maya, Reaper, VCV Rack, DaVinci Resolve",
      footerLink: [
        {
          name: "Cristal - Youtube",
          url: "https://youtu.be/Jn3yiE3OJA0"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nature.webp"),
      projectName: "Nature pure",
      projectDesc:
        "Nature pure est un projet vidéo auxquelle j'ai contribué pendant 2 mois avec mes partenaires. Le projet repose sur la technologie du logiciel MadMapper.",
      role: "Rôle: Cadreur, monteur vidéo et sonore",
      technology: "Technologie: Reaper, DaVinci Resolve",
      footerLink: [
        {
          name: "Nature pure - Youtube",
          url: "https://youtu.be/3B1WU681xbU"
        }
      ]
    },
    {
      image: require("./assets/images/MDM1.png"),
      projectName: "Mal du Miroir",
      projectDesc:
        "Mal du Miroir est un projet vidéo auxquelle j'ai contribué pendant 2 mois avec mes partenaires. Le projet repose sur la technologie du logiciel MadMapper.",
      role: "Rôle: Cadreur, monteur vidéo et sonore",
      technology:
        "Technologie: Maya, Reaper, VCV Rack, DaVinci Resolve et MadMapper",
      footerLink: [
        {
          name: "Mal du Miroir - Youtube",
          url: "https://youtu.be/yJVsUHux11Y"
        }
      ]
    },
    {
      image: require("./assets/images/btc.png"),
      projectName: "Mal du Miroir - Behind the scene",
      projectDesc:
        "Quelques 'Behind the scene' du projet Mal du Miroir est un projet vidéo auxquelle j'ai contribué.",
      role: "Rôle: Cadreur, monteur vidéo et sonore",
      technology:
        "Technologie: Maya, Reaper, VCV Rack, DaVinci Resolve et MadMapper",
      footerLink: [
        {
          name: "Mal du Miroir (Behind the scene) - Youtube",
          url: "https://youtu.be/mMlv-xTHmVM"
        }
      ]
    }*/
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "fasle", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Me contacter ☎️"),
  subtitle:
    "Envie de discuter d'un projet ou simplement de dire bonjour ? Ma boîte de réception est ouverte à tous.",
  number: "(438) 408-7396",
  email_address: "Antoine_haddad1@yahoo.ca"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
