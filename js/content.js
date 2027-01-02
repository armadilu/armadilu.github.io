/* ================================================================
   THE ONLY FILE YOU NEED TO EDIT.
   Photos: drop them in the "photos" folder, then write the name here,
   e.g.  photo: "photos/clozy.jpg"
         Two or more swipe:  photos: ["photos/a.jpg", "photos/a-2.jpg"]
         Short .mp4 clips work too. Add  fit: true  to stop cropping.
   Links:  paste them between the quotes. "" hides the button.
   ================================================================ */
const SITE = {
  email: "aamina34289@gmail.com",
  github: "https://github.com/armadilu",
  linkedin: "https://www.linkedin.com/in/aamina-khan-2555173b3/",
  resume: "resume.pdf",  // replace this file when your resume changes
  me: "photos/me.jpg",                // a photo of you for the About section

  scene: "photos/scene.mp4",  // the moving street between the projects and About. "" removes it

  // Each project is one swipeable card. Add a photo to replace its moving artwork.
  projects: [
    { id: "heart-disease", name: "Heart disease prediction", vis: "heart", line: "A model that identified 89 of the 102 patients who had heart disease.",
      story: ["I trained and compared four models on 920 patient records, then tested them on 184 patients they hadn't seen. XGBoost performed best, with 84% accuracy.",
              "Accuracy wasn't the only thing I looked at. Missing a patient who is ill is worse than a false alarm, so I also chose the model for how few patients it missed."],
      role: "Built during my CodeAlpha internship. It's a learning project, not a diagnostic tool.", tools: ["Python", "scikit-learn", "XGBoost"], code: "", demo: "", photos: ["photos/heart-roc.jpg", "photos/heart-results.jpg"], fit: true },
    { id: "canopy-watch", name: "Canopy Watch", vis: "ember", line: "Scores forest fire risk from live weather and warns you early.",
      story: ["Canopy Watch reads live US weather and scores the fire risk from 0 to 100. When the score gets too high, it sends an alert to your phone. The 3D forest on the page reacts too: the trees dry out, then catch fire.",
              "I trained the model on 244 real summer days. In testing it caught 90% of the days that had fires, and the page shows what pushed each score up or down."],
      role: "Science fair project, built with help from Claude Code.", tools: ["Python", "FastAPI", "scikit-learn", "Three.js"], code: "https://github.com/armadilu/canopy-watch", demo: "", photos: ["photos/canopy-fire.jpg", "photos/canopy-calm.jpg", "photos/canopy-gauge.jpg", "photos/canopy-explore.jpg"] },
    { id: "biosync", name: "BioSync", vis: "helix", line: "Turns a disease name into a sourced research report.",
      story: ["BioSync searches PubMed, UniProt and OpenFDA, then puts the findings into one report with a written summary and charts.",
              "You can ask follow-up questions afterwards, and it returns to the databases when it needs more information."],
      role: "Solo project, built with Claude Code.", tools: ["Python", "Playwright", "Groq"], code: "", demo: "", photos: ["photos/biosync-charts.jpg", "photos/biosync-papers.jpg"] },
    { id: "jama", name: "JAMA", vis: "jama", line: "Keeps large family outings together on one live map.",
      story: ["Planning an outing for a large family usually means several cars and a very long group chat. JAMA shows every car on one map, so everyone knows who is close and who is delayed.",
              "If a place gets too crowded, the organiser changes the destination once and the whole group is updated."],
      role: "I'm a developer on the project, which is led by Ahmad. It's still in progress.", tools: ["Flutter", "NestJS", "PostgreSQL", "FastAPI"], code: "", demo: "", photo: "" },
    { id: "emotion", name: "Emotion recognition", vis: "voice", line: "Recognises eight emotions from a short voice recording.",
      story: ["My first version scored 79% in training and only 28% on new recordings, because it had memorised the data instead of learning from it.",
              "I redesigned it as a smaller network and trained it on more varied audio. The next step is testing it on speakers it has never heard."],
      role: "Built during my CodeAlpha internship.", tools: ["TensorFlow", "librosa", "Gradio"], code: "", demo: "https://huggingface.co/spaces/emm-xin19/CodeAlpha-EmotionRecognition_AaminaKhan", photo: "photos/emotion-features.jpg", fit: true },
    { id: "clozy", name: "Clozy", vis: "rain", line: "A clothesline that moves laundry indoors when it rains.",
      story: ["A rain sensor detects the first drops and a motor turns the rod, bringing the clothes under shelter. We designed it for homes where nobody is around to bring them in.",
              "It won 3rd place in a robotics competition in October 2025."],
      role: "Team project. I helped build and wire it, and presented it to the judges.", tools: ["Arduino", "Rain sensor", "Servo motor"], code: "", demo: "", photos: ["photos/clozy-team.jpg", "photos/clozy-wiring.mp4"] },
    { id: "wellspace", name: "WellSpace", vis: "video", video: "video/wellspace.mp4", poster: "video/wellspace.jpg", line: "A calm online space where students can find support.",
      story: ["A student wellness portal with wellbeing resources, academic help, appointment booking and a guided breathing exercise.",
              "It's written in plain HTML, CSS and JavaScript, with a lot of attention on motion and small interactions."],
      role: "College project, designed and built by me.", tools: ["HTML", "CSS", "JavaScript", "GSAP"], code: "https://github.com/armadilu/student-wellness-portal", demo: "", photos: ["photos/wellspace.jpg", "photos/wellspace-calm.jpg", "photos/wellspace-resources.jpg"] },
    { id: "coolair", name: "CoolAir", vis: "air", line: "A shop and booking site for an air conditioning company.",
      story: ["It covers an online shop, service booking, and separate dashboards for customers, technicians and the admin.",
              "I used it to practise more advanced frontend work in React."],
      role: "Solo project.", tools: ["React", "GSAP", "Supabase"], code: "", demo: "", photos: ["photos/coolair.jpg", "photos/coolair-shop.jpg"] },
  ],

  skills: [
    { group: "Programming", items: ["Python", "JavaScript", "SQL", "HTML", "CSS"] },
    { group: "Machine learning", items: ["scikit-learn", "TensorFlow", "pandas", "NumPy", "Google Colab"] },
    { group: "Hardware", items: ["Arduino", "Sensors", "Circuit wiring"] },
    { group: "Learning now", items: ["Git and GitHub", "FastAPI", "Node.js"] },
  ],

  path: [
    { when: "2026 to 2027", what: "Bachelor's Degree in Artificial Intelligence", where: "Big Academy, Riyadh" },
    { when: "2026", what: "Machine Learning Intern, virtual", where: "CodeAlpha" },
    { when: "2024 to 2026", what: "Associate's Degree in Computing and AI", where: "Big Academy, Riyadh" },
    { when: "2010 to 2024", what: "High School Diploma, Science", where: "International Indian School Riyadh" },
  ],

  // Click a card to open the pictures. Two pictures can be swiped.
  certificates: [
    { name: "ATHE Level 5 Extended Diploma in Computing", note: "Distinction, October 2026", photos: ["photos/level5.jpg", "photos/level5-2.jpg"] },
    { name: "ATHE Level 4 Extended Diploma in Computing", note: "Distinction, January 2026", photos: ["photos/level4.jpg", "photos/level4-2.jpg"] },
    { name: "3rd place, BIG Academy Robotics Expo", note: "With Clozy, October 2025", photos: ["photos/robotics-award.jpg", "photos/robotics-award-2.jpg"], award: true },
    { name: "Certificate of Academic Excellence", note: "International Indian School Riyadh, 2023 to 2024", photos: ["photos/excellence-award.jpg"], award: true },
    { name: "Create Your First Python Program", note: "UST via Coursera, November 2025", photos: ["photos/python-coursera.jpg"], link: "https://coursera.org/verify/OPKFM8J3H2UB" },
    { name: "IT Foundations (Microsoft 365)", note: "16-hour workshop, Eucléa Business School, September 2024", photos: ["photos/it-foundations.jpg"] },
    // When you find it, remove the two slashes at the start of the next line and add the picture.
    // { name: "Advanced Certification in Agentic AI", note: "Professional certification", photos: ["photos/agentic-ai.jpg"] },
  ],

  // 5 to 8 works best. To add yours, copy a line and change the file name and title.
  // Use fit: true for charts, so nothing gets cut off.
  gallery: [
    { photo: "photos/clozy-team.jpg", title: "Presenting Clozy" },
    { photo: "photos/clozy-wiring.mp4", title: "Testing the Clozy motor" },
    { photo: "photos/wellspace-calm.jpg", title: "WellSpace breathing timer" },
    { photo: "photos/heart-results.jpg", title: "Heart disease model results", fit: true },
    { photo: "photos/biosync-papers.jpg", title: "Papers and proteins found by BioSync" },
    { photo: "photos/coolair-shop.jpg", title: "CoolAir shop" },
  ],
};
