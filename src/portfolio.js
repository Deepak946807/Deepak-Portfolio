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
  username: "Deepak",
  title: "Hi, I'm Deepak",
  // Fallback text (used only if bioVariants is empty). The animated version below
  // is what actually displays and cycles between the two identities.
  subTitle: emoji(
    "A Robotics & AI/ML Engineering undergrad who also builds full-stack web apps 🚀"
  ),
  // These two lines are typed out one at a time, pause for ~10s so they can be
  // read, then get erased and swapped — looping forever. Edit the wording here,
  // not in the component.
  bioVariants: [
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks.",
    "A Robotics & AI/ML Engineering undergraduate passionate about deep learning, computer vision, NLP and autonomous robotics — building CNN-based models, embedded systems and IoT-driven solutions."
  ],
  resumeLink: "yes", // Left empty on purpose: the Download button uses the resume.pdf file directly
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Deepak946807",
  linkedin: "https://linkedin.com/in/deepak-ai-robotics",
  gmail: "deepakbagotiya38@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULL STACK DEVELOPER & AI/ML + ROBOTICS ENGINEER",
  skills: [
  emoji(
    "⚡ Build full-stack MERN web applications with secure JWT authentication and Razorpay payment integration"
  ),
  emoji(
    "⚡ Design and deploy CNN-based deep learning models for real-time image classification via Flask APIs"
  ),
  emoji(
    "⚡ Develop NLP-based chatbots and GPS-enabled Android applications with SQLite storage"
  ),
  emoji(
    "⚡ Build IoT and embedded systems using Arduino, sensors and microcontrollers"
  ),
  emoji(
    "⚡ Create RESTful APIs and backend services with Node.js/Express and Flask"
  )
],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
   {
  skillName: "c",
  fontAwesomeClassname: "fas fa-code"
},
{
  skillName: "c++",
  fontAwesomeClassname: "fab fa-cuttlefish"
},
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
    skillName: "mongodb",
    fontAwesomeClassname: "fas fa-leaf"
  },
  {
  skillName: "REST APIs",
  fontAwesomeClassname: "fas fa-server"
},
{
  skillName: "JWT auth",
  fontAwesomeClassname: "fas fa-lock"
},
    {
      skillName: "android",
      fontAwesomeClassname: "fab fa-android"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "github",
      fontAwesomeClassname: "fab fa-github"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
  skillName: "Flask API",
  fontAwesomeClassname: "fas fa-flask"
},
  {
    skillName: "machine learning",
    fontAwesomeClassname: "fas fa-brain"
  },
  {
    skillName: "deep learning",
    fontAwesomeClassname: "fas fa-network-wired"
  },
  {
    skillName: "computer vision",
    fontAwesomeClassname: "fas fa-eye"
  },
  {
    skillName: "NLP",
    fontAwesomeClassname: "fas fa-comments"
  },
  {
  skillName: "linux",
  fontAwesomeClassname: "fab fa-linux"
},
{
  skillName: "postman",
  fontAwesomeClassname: "fas fa-paper-plane"
},

{
  skillName: "razorpay/payments",
  fontAwesomeClassname: "fas fa-credit-card"
},
{
  skillName: "sensors",
  fontAwesomeClassname: "fas fa-wave-square"
},
{
  skillName: "unit testing",
  fontAwesomeClassname: "fas fa-vial"
},
  
  {
    skillName: "GPS/location",
    fontAwesomeClassname: "fas fa-satellite"
  },
  {
    skillName: "robotics",
    fontAwesomeClassname: "fas fa-robot"
  },
  {
    skillName: "embedded/IoT",
    fontAwesomeClassname: "fas fa-microchip"
  }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Chandigarh Engineering College, Jhanjeri",
      logo: require("./assets/images/custom/cgc.png"),
      subHeader: "Bachelor of Technology — Computer Science (CSE) With Robotics and AI",
      duration: "2024 – 2028",
      desc: "Current CGPA: 8.46",
     descBullets: [
  "Core coursework: DSA, OOP, DBMS, Operating Systems and Computer Organization",
  "Specialization in Advanced AI, Machine Learning and Deep Learning, with hands-on application in Generative AI",
  "Applied experience in full-stack web development, embedded systems and robotics"
]
    },
    {
      schoolName: "Prince Uch Madhyamik Vidyalaya",
      logo: require("./assets/images/custom/princee.png"),
      subHeader: "Secondary School, Sikar, Rajasthan",
      duration: "2023",
      desc: "Percentage: 75.6%",
      descBullets: [
  "Completed Senior Secondary (Class XII) with Physics, Chemistry, Mathematics and Computer Science",
  "Built strong fundamentals in Mathematics and core sciences before pursuing Engineering"
]
    }
  ]
};

// Your top proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Full Stack Web Development (MERN)", //Insert stack or technology you have experience in
      progressPercentage: "83%" //Insert relative proficiency in percentage
    },
    {
      Stack: "AI / Machine Learning / Deep Learning",
      progressPercentage: "85%"
    },
    {
      Stack: "Android Development",
      progressPercentage: "70%"
    },
    {
      Stack: "Robotics / Embedded Systems / IoT",
      progressPercentage: "65%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Industrial Trainee — Robo-AI",
      company: "My Equation",
      companylogo: require("./assets/images/custom/myequ.png"),
      date: "June 2025 – August 2025",
      desc: "Completed an industrial training program on Robotics and AI, recognised by Startup India and backed by AICGUSEC.",
      descBullets: [
        "Hands-on exposure to robotics concepts alongside AI/ML fundamentals",
        "Worked on applied problem-solving tasks under an industry-style training structure"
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

// Projects — major (resume) projects plus the smaller practice projects
const bigProjects = {
  title: "Big Projects",
  subtitle: "MAJOR PROJECTS — FULL-STACK, ANDROID,AI/ML AND DEEP LEARNING ",
  projects: [
    {
      projectName: "Appointy — Doctor Appointment Booking Web App",
      projectDesc: "Full-stack MERN app for booking doctor appointments with secure Razorpay payments. Three-level auth (Patient/Doctor/Admin) with JWT, real-time chat/voice/video consultation before booking, and dedicated dashboards for doctors and admins.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807"}]
    },
    {
      projectName: "Malaria Detection using Deep Learning",
      projectDesc: "CNN-based deep learning model that classifies malaria-infected, normal and invalid blood cell images at ~95% accuracy, wrapped in a Flask web app.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/Malaria-Detection-using-Deep-Learning"},
    {name: "Live Demo", url: "https://malaria-detection-using-deep-learning-6tj5.onrender.com/"}
  ]
    },
    {
      projectName: "Quotes Recommendation Chatbot",
      projectDesc: "An NLP-based chatbot that recommends quotes based on user input, using tokenization and similarity matching. Built with Rasa, NLTK/Scikit-learn.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/QUOTES-RECOMMENDATION-CHATBOT-USING-NLP"}]
    },
    {
      projectName: "Ultimate Territorial Marathon (Android App)",
      projectDesc: "Location-based fitness tracking Android app — users claim territories by completing GPS loops on a live map. SQLite-backed, step sensor integration, levels and points.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/Ultimate-Territorial-Marathon"}]
    }
  ],
  display: true
};

const miniProjects = {
  title: "Mini Projects",
  subtitle: "SMALLER PROJECTS BUILT WHILE PRACTICING NEW TOOLS AND APIS",
  projects: [
    {
  projectName: "Banking System (OOP + Web)",
  projectDesc: "A Python banking system with an OOP core engine, shared by a CLI and a Flask web app. Hashed PINs, KYC profiles, live Chart.js analytics, full unittest suite.",
  footerLink: [
    {name: "View Code", url: "https://github.com/Deepak946807/banking-system"},
    {name: "Live Demo", url: "https://banking-system-oiiv.onrender.com"}
  ]
},
    {
      projectName: "Kanban Board — Drag & Drop",
      projectDesc: "A drag-and-drop Kanban task board across To Do / In Progress / Done columns.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/Kanban-Board-Drag-Drop"},
        {name: "Live Demo", url: "https://deepak946807.github.io/Kanban-Board-Drag-Drop/"}
      ]
    },
    {
      projectName: "CINEMASCOPE — Movie Database Search",
      projectDesc: "A movie/series search app on the OMDb API with live debounced search, filters, pagination and a detail modal.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/CINEMASCOPE-Movie-Database-Search"},
        {name: "Live Demo", url: "https://deepak946807.github.io/CINEMASCOPE-Movie-Database-Search/"}
      ]
    },
    {
      projectName: "APOD Explorer — NASA Astronomy Picture of the Day",
      projectDesc: "Consumes NASA's APOD API with date navigation, caching, favorites and keyboard navigation.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/Nasa-Apod-Explorer-"},
        {name: "Live Demo", url: "https://deepak946807.github.io/Nasa-Apod-Explorer-/"}
      ]
    },
    {
      projectName: "Sentence Translator",
      projectDesc: "A Node.js + Express translator supporting 25+ languages plus Hinglish, with copy and text-to-speech.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/Sentence-Translator"}, {name: "Live Demo", url: "https://sentence-translator-wiso.onrender.com/"}]
    },
    {
      projectName: "Student Record System (CRUD)",
      projectDesc: "A full-stack student records app with Express + Node's built-in SQLite, full CRUD via REST API.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/-Student-record-system"}, {name: "Live Demo", url: "https://student-record-system-q3gg.onrender.com/"}]
    },
    {
      projectName: "Skyline — Animated Weather App",
      projectDesc: "A weather app with an animated sky scene matching real conditions, plus a 7-day forecast strip.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/-Skyline-Animated-Weather-App"},
        {name: "Live Demo", url: "https://deepak946807.github.io/-Skyline-Animated-Weather-App/"}
      ]
    },
    {
      projectName: "QR Code Generator",
      projectDesc: "A clean, minimalist, and responsive web application that allows users to instantly generate high-quality QR codes from any text or URL input.",
      footerLink: [{name: "View Code", url: "https://github.com/Deepak946807/QR-code-Generator-web-app"}, {name: "Live Demo", url: "https://deepak946807.github.io/QR-code-Generator-web-app/"}]  
    }
  ],
  display: true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, certifications and training programs I've completed so far!",

  achievementsCards: [
    {
      title: "Generative AI Certifications — Microsoft & LinkedIn Learning",
      subtitle:
        "Career Essentials in Generative AI, Ethics in the Age of Generative AI (1.40 CPE, NASBA Registered), Everyday AI Concepts, Learning Microsoft 365 Copilot for Work, What Is Generative AI?, and Your Top AI Questions Answered — all completed June 2026.",
      image: require("./assets/images/custom/microsoft-linkedin.png"),
      imageAlt: "Certification Badge",
      footerLink: [
  {
    name: "View Certificate",
    url: process.env.PUBLIC_URL + "/certificates/genai-certificate.pdf"
  }
]
    },
    {
  title: "HackAndWin 3.0 — National Level Hackathon",
  subtitle:
    "Participated in HackAndWin 3.0, a national-level hackathon, collaborating with a team to design and develop a solution under strict time constraints — covering ideation, problem-solving and rapid project development.",
  image: require("./assets/images/custom/hackathon.png"),
  imageAlt: "Hackathon Badge",
  footerLink: [
    {
      name: "View Certificate",
      url: process.env.PUBLIC_URL + "/certificates/hackathon.pdf"
    }
  ]
},
    {
  title: "Experiential Learning — FutureSkills Prime (NASSCOM & MeitY)",
  subtitle:
    "Completed a certified course on Experiential Learning, aligned to NSQF Level 5 (Essentials of Solution Development in IT), under the Government of India's MeitY-NASSCOM FutureSkills Prime initiative. Scored 76/100.",
  image: require("./assets/images/custom/futureskill.png"),
  imageAlt: "FutureSkills Prime Certification Badge",
  footerLink: [
    {
      name: "View Certificate",
      url: process.env.PUBLIC_URL + "/certificates/futureskill.pdf"
    }
  ]
},
    {
      title: "Robo-AI Industrial Training Program",
      subtitle:
        "Completed at My Equation (recognised by Startup India, backed by AICGUSEC), June 2025 – August 2025.",
      image: require("./assets/images/custom/myequation.png"),
      imageAlt: "Robo-AI Training Badge",
      footerLink: [
  {
    name: "View Certificate",
    url: process.env.PUBLIC_URL + "/certificates/roboai.pdf"
  }
]
    },
    
    {
      title: "Programming Fundamentals — Infosys Springboard",
      subtitle:
        "Java Programming Fundamentals (March 2026) and Programming Fundamentals using Python (October 2025).",
      image: require("./assets/images/custom/infosys.png"),
      imageAlt: "Programming Certification Badge",
     footerLink: [
  {
    name: "View Certificates",
    url: process.env.PUBLIC_URL + "/certificates/infosys-certificates.pdf"
  }
]

    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "Coming soon — check back later!",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // No blogs yet — flip to true once you start writing
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "Coming soon!",
  talks: [],
  display: false // No talks yet — flip to true if you give one
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Coming soon!",
  podcast: [],
  display: false // No podcast yet — flip to true if you start one
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 9468071300",
  email_address: "deepakbagotiya38@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // No Twitter handle provided yet — flip to true once you add one
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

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
  miniProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
