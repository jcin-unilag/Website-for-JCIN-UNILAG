/* =====================================================================
   JCIN UNILAG — Impact Report 2025/26 (web edition)
   ---------------------------------------------------------------------
   Content for impact-report.html. Modelled on jci.cc/reports/2026-impact-report.
   Source: Programs & Projects Impact Report 2025/26 and the project reports.

   Project photos, dates, chairs and headline numbers come from
   SITE.projects in content/site-data.js, so you only edit them there.
   This file adds what the impact page needs on top: chapter intros,
   fact strips, where each project happened, a fuller write-up and
   label/value facts.

   Public-site rules: no naira amounts, no ULSU, quotes only if verbatim.

   To publish the full designed report (PDF or flipbook), paste its link
   into SITE.links.impactReport in content/site-data.js.
   ===================================================================== */
window.IMPACT = {
  year: "2025/26",
  title: "2025/26 Impact Report",
  intro: "Our 2025/26 year in one place: twelve projects planned, funded and delivered by members, from free tutoring and a school Pad Bank to a marketplace clean-up and a campus-wide welcome for new students. Everything here comes from the reports our project teams wrote.",

  // Report cover (A4 portrait image), used where the flipbook can't show
  cover: "assets/report/impact-report-2025-26-cover.jpg",

  // The designed report as a page-turning flipbook (public edition: no naira amounts).
  // Page images: assets/report/2025-26/page-01.jpg … page-24.jpg. Replace them and the PDF together.
  ebook: {
    pages: 24,
    path: "assets/report/2025-26/page-",
    ext: ".jpg",
    pdf: "assets/report/JCIN-UNILAG-Impact-Report-2025-26.pdf",
    note: "The Programs & Projects Impact Report 2025/26, modelled on JCI's 2026 Impact Report. Flip through it here, or download the PDF."
  },

  // Year at a glance (from the P&P Impact Report 2025/26, section 3)
  glance: [
    { value: "12", label: "Projects delivered" },
    { value: "2,000+", label: "Direct beneficiaries" },
    { value: "20+", label: "Partners and collaborators" },
    { value: "100+", label: "Volunteers mobilised" }
  ],

  // The REACH Agenda (the year's framework)
  reach: [
    { letter: "R", name: "Retention and Sustenance", text: "Keeping members engaged, connected and invested in the organisation." },
    { letter: "E", name: "Empowerment through Purposeful Training", text: "Equipping members and the people we serve with skills, knowledge and confidence." },
    { letter: "A", name: "Awareness and Visibility", text: "Raising JCIN UNILAG's profile on campus and beyond." },
    { letter: "C", name: "Collaboration and Synergy", text: "Building partnerships that multiply our impact." },
    { letter: "H", name: "Home", text: "A real sense of belonging within the Local Organisation." }
  ],

  // Chapters: one per project category, in this order
  chapters: [
    {
      id: "education", category: "Education", eyebrow: "Education",
      title: "Learning that outlasts the project",
      intro: "Free tutoring, mentorship and a permanent bookshelf at a Bariga school, and a campus competition run on rules and scoring our members wrote.",
      facts: [["Projects", "2"], ["Students reached", "516+"], ["Competitors", "25"], ["Audience", "100+"]]
    },
    {
      id: "health", category: "Health", eyebrow: "Health",
      title: "Health education, screenings and life-saving skills",
      intro: "Menstrual health in a Lagos public school, free check-ups and CPR training on campus, and a webinar on mental well-being.",
      facts: [["Projects", "3"], ["Students reached", "335"], ["Health screenings", "95"], ["Trained in CPR", "65"]]
    },
    {
      id: "community", category: "Community", eyebrow: "Community",
      title: "Cleaner spaces and a warmer welcome",
      intro: "Our first environmental project took us to a school and a marketplace in Bariga; on campus, we met new students where they were.",
      facts: [["Projects", "2"], ["Students reached", "500+"], ["Bins donated", "15"], ["Bags of waste cleared", "15+"]]
    },
    {
      id: "membership", category: "Membership & Experience", eyebrow: "Membership & Experience",
      title: "A home for every Jaycee",
      intro: "The projects that keep members connected: a back-to-school hangout, a week of Valentine activities, a directorate hangout, an inter-organisation sports day and the Convention that closed the year.",
      facts: [["Projects", "5"], ["Hangout attendees", "90"], ["Directorate members", "26"], ["Team titles at Sports Day", "3/3"]]
    }
  ],

  // Extra detail per project (keyed by the project's name in SITE.projects)
  projects: {
    "Educate A Child": {
      where: "Bright Achievers Academy, Bariga",
      lead: "Our flagship education project ran in two arms this year: weekly tutoring and a one-day outreach.",
      body: "Over five weeks, tutors covered 22 subjects. The outreach added mentorship sessions, and the team left a bookshelf of more than 300 books so the school keeps a learning corner long after we've gone. Members also coached the students for a debate competition, which they went on to win.",
      facts: [["Students reached", "516+"], ["Subjects tutored", "22"], ["Books on the new bookshelf", "300+"], ["Debate competition", "Won"]]
    },
    "Public Speaking & Spelling Bee": {
      where: "Afe Babalola Hall, UNILAG",
      lead: "A four-day campus competition in public speaking and spelling.",
      body: "Our members provided the backbone of the competition: they wrote the rules and scoring, recommended topics, compiled the spelling word list, sourced the judges, and ran scoring and timekeeping across all four days.",
      facts: [["Public speaking competitors", "11"], ["Spelling Bee competitors", "14"], ["Judges sourced", "3"], ["Volunteers", "10+"]]
    },
    "Her Cycle, Her Health": {
      where: "Akoka Junior Secondary School, Akoka",
      lead: "Menstrual and reproductive health education for teenagers, with boys in the room too.",
      body: "Talks covered menstrual health, PCOS and painful periods, and stigma. Students received sanitary pads, and the school now has a Pad Bank so girls can keep getting products after the event. It was one of the year's most partner-rich projects.",
      facts: [["Students reached", "335"], ["Girls / boys", "305 / 30"], ["Pads in the new Pad Bank", "200+"], ["Partner organisations", "5+"]]
    },
    "Blood and Wellness Drive": {
      where: "Access Bank, UNILAG branch, Akoka",
      lead: "Planned as a blood drive, rebuilt as a wider wellness drive when the University advised against another donation exercise.",
      body: "Attendees got free check-ups (blood pressure, blood sugar, BMI, blood group, height and weight), two health talks on youth health and stress, and hands-on emergency response and CPR training.",
      facts: [["Participants", "135"], ["Health screenings", "95"], ["Health talk attendance", "105"], ["Trained in CPR", "65"]]
    },
    "Mental Health Awareness": {
      where: "Online webinar",
      lead: "A safe space to talk about emotional health, moved online to keep it going.",
      body: "When scheduling made an in-person session impossible during JCIN UNILAG Week, the team ran it as a webinar instead. Two speakers covered well-being, coping strategies and when to seek support.",
      facts: [["Format", "Virtual webinar"], ["Expert speakers", "2"]]
    },
    "Clean the Community": {
      where: "CMS Grammar School and Bariga Marketplace",
      lead: "Our first-ever environmental project, themed Zero Waste.",
      body: "Day one was at CMS Grammar School: three speakers on environmental responsibility and the psychology of littering, and 15 waste and recycling bins donated to the school. Day two was a clean-up of Bariga Marketplace with one-on-one conversations with traders, alongside volunteers from Rotaract Club of Lagos and Zannytecture Recycling.",
      facts: [["Students reached", "500+"], ["Bins donated", "15"], ["Bags of waste cleared", "15+"], ["Community members and stalls reached", "50+ / 7+"]]
    },
    "Matriculation Awareness": {
      where: "High-traffic areas across UNILAG",
      lead: "Catching new students early, during matriculation.",
      body: "A team of about fifteen members ran a campus-wide campaign of one-on-one conversations, flyers and content. Before it began, the President ran a volunteer training session on confident outreach and pitching, so members built skills as well as reach.",
      facts: [["Planning team", "15 members"], ["Approach", "One-on-one conversations"]]
    },
    "Back-to-School Hangout": {
      where: "UBA Park, UNILAG",
      lead: "The opener of the year, themed Sun, Snacks and Fun.",
      body: "Members came in team colours for a day of team games, food and free time, from 11am to 6pm. Every directorate took part, and prospective members joined in too.",
      facts: [["Sign-ups", "110"], ["Attendees", "About 90"], ["Directorates represented", "All 9"]]
    },
    "Valentine Project": {
      where: "Faculty of Science, UNILAG, and across campus",
      lead: "Celebrating community love through kindness, connection and service.",
      body: "Members handed out sweets and affirmations across campus, exchanged gifts, sent letters of appreciation to every member, and ended with a movie and karaoke night and a Share the Love wall.",
      facts: [["Activities", "6 in one week"]]
    },
    "Programs & Projects Team Hangout": {
      where: "Lagoon Front, UNILAG",
      lead: "Gather and Groove: a day for the directorate to bond.",
      body: "Three teams played their way through games like the Whisper Challenge, Charades and Two Truths and a Lie, helping new members get to know the people they'd plan projects with all year.",
      facts: [["Members", "26"], ["Teams", "3"]]
    },
    "Sports Day": {
      where: "University of Lagos Sports Complex",
      lead: "JCIN UNILAG Week closed with a day of competition and friendship.",
      body: "Members played football, track races, volleyball and basketball alongside Maritime Forum, Rotaract Club of Lagos and TIS. JCIN UNILAG swept the team events, and the day opened doors: Maritime Forum later invited us to its conference.",
      facts: [["Organisations taking part", "4"], ["Team titles won", "3/3"]]
    },
    "39th Convention & 40th Investiture": {
      where: "ISL Hall, Distance Learning Institute, UNILAG",
      lead: "Our flagship night closed the year by celebrating our own.",
      body: "Board members, project chairs, team members and rookies were recognised for the year's work, the Class of 2026 was celebrated, and a keynote showed guests what JCI offers. The night ended with the 40th investiture, the formal handover from the REACH board to the 2026/27 board. A 19-member team planned it over four months.",
      facts: [["Attendees", "122"], ["Awards, plaques and certificates", "169"], ["Project chairs and co-chairs recognised", "27"], ["Planning team", "19 members"]]
    }
  },

  // What stays behind (lasting results)
  legacies: [
    { value: "300+", label: "books", text: "A permanent bookshelf at Bright Achievers Academy, Bariga (Educate A Child)." },
    { value: "200+", label: "pads", text: "A Pad Bank at Akoka Junior Secondary School so girls keep access after the event (Her Cycle, Her Health).", featured: true },
    { value: "15", label: "bins", text: "Waste and recycling bins in use at CMS Grammar School, Bariga (Clean the Community)." },
    { value: "65", label: "people", text: "Trained in emergency response and CPR (Blood and Wellness Drive)." }
  ],

  // Looking ahead (forward-looking, from the report's recommendations)
  ahead: [
    ["Start early", "Plan projects, and especially sponsorship, two to three months ahead."],
    ["Lock approvals in writing", "Confirm venues and university approvals formally, with a plan B ready."],
    ["Design for what stays", "Build in legacies like the Pad Bank and the bookshelf from the start."],
    ["Stronger volunteer systems", "Day-before check-ins and a standby pool for every project."],
    ["Keep documenting", "Good records made this report possible, and they protect the chapter's memory."]
  ]
};
