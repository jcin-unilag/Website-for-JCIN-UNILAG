/* =====================================================================
   JCIN UNILAG WEBSITE: EDITABLE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file most people need to edit to keep the site
   up to date. You do not need to touch any other file.

   HOW TO EDIT
   1. Change the text between the quote marks "like this".
   2. Keep every comma at the end of a line. A missing comma breaks the site.
   3. Leave a value as "" (empty quotes) if you don't have it yet.
      The site will show a yellow "TBC" tag there instead of a gap.
   4. Images go in the /assets/photos folder. Write the file name,
      e.g. image: "assets/photos/induction-2026.jpg"
   5. Save, then check the page in your browser before publishing.

   Owner: Media & Communications II   ·   Oversight: EVP Office
   ===================================================================== */

window.SITE = {

  /* ---------- PROTOTYPE BANNER ----------
     The thin black strip at the top of every page.
     Change true to false on launch day to remove it everywhere. */
  showPrototypeBanner: false,

  /* ---------- CONTACT & LINKS ---------- */
  contact: {
    email: "jciuniversityoflagos@gmail.com",     // official LO email
    projectsEmail: "jcinunilagprojects@gmail.com", // Programs & Projects
    phone: "",                                   // optional
    address: "University of Lagos, Akoka, Lagos"
  },

  socials: [
    { name: "Instagram", url: "https://www.instagram.com/jcin_unilag/" },
    { name: "LinkedIn",  url: "" },
    { name: "X (Twitter)", url: "https://x.com/jcin_unilag" },
    { name: "WhatsApp Channel", url: "" }
  ],

  links: {
    jci: "https://jci.cc/",
    jciNigeria: "",                              // JCI Nigeria website
    impactReport: "assets/report/JCIN-UNILAG-Impact-Report-2025-26.pdf", // the designed 2025/26 Impact Report (public edition PDF); shows "Read the full report" on impact-report.html
    application: "",                             // Google Form for membership applications (used when recruitment.isOpen is true)
    waitlist: "https://chat.whatsapp.com/ImQ5qB3rJD5EXRO6BMvyZO"  // WhatsApp group for people interested in the next recruitment batch
  },

  /* ---------- MENU PHOTOS (the pictures in the hover menus) ----------
     Landscape photos, roughly 4:3, e.g. "assets/photos/menu-leadership.jpg".
     Leave "" to show a branded placeholder. */
  menuPhotos: {
    whoWeAre: "assets/photos/menu-who-we-are.jpg", legacy: "assets/photos/menu-legacy.jpg",
    leadership: "assets/photos/menu-leadership.jpg", impact: "assets/photos/menu-impact.jpg",
    individual: "assets/photos/menu-individual.jpg", business: "assets/photos/menu-business.jpg", community: "assets/photos/menu-community.jpg", international: "assets/photos/menu-international.jpg", events: "assets/photos/menu-events.jpg"
  },

  /* ---------- FORMS ----------
     Paste the Formspree (or similar) endpoint for each form.
     Until these are filled in, the forms show a "not connected yet" note. */
  forms: {
    partner: "https://formspree.io/f/xbgylddo",                                 // goes to Sponsorship & Partnership
    contact: "https://formspree.io/f/xyejzkko"                                  // goes to the Secretariat
  },

  /* ---------- RECRUITMENT (Join page) ---------- */
  recruitment: {
    isOpen: false,                               // true + an application link = "Apply now"; otherwise buttons go to the WhatsApp waiting list
    window: "First batch closed",                 // e.g. "1 – 20 December 2026" or "Open now"
    inductionDate: "Thursday, 17 December 2026", // e.g. "Saturday, 13 December 2026"
    nextWindow: "around March 2027",             // when the next batch opens
    dues: "shared during recruitment"           // membership dues, e.g. "₦5,000 per year"
  },

  /* ---------- HEADLINE NUMBERS (Home page) ----------
     Only use figures we can defend. Use a range if a number isn't confirmed. */
  statsYear: "2025/26",
  stats: [
    { value: "12",  label: "projects planned and delivered by members" },
    { value: "15",  label: "external engagements with partners, chapters and programmes" },
    { value: "1st", label: "place at the LASU Quiz competition", highlight: true },
    { value: "2nd", label: "place at the IHOC competition" }
  ],

  /* ---------- EVENTS (Home page) ----------
     Put the soonest event first. Remove events once they've passed. */
  events: [
    {
      id: "ga-induction-2026",                     // link target, e.g. events.html#ga-induction-2026
      title: "General Assembly & Induction: Highlights",
      date: "Thursday, 17 December 2026",
      dateConfirmed: true,
      past: true,                                  // past events show as a recap, after upcoming ones
      description: "Our first batch of 2026/27 members took the oath and officially joined JCIN UNILAG. Meet our new members.",
      image: "assets/photos/ga-induction-2026.jpg",
      button: { label: "See the highlights", url: "events.html#ga-highlights" },
      tone: "teal"
    },
    {
      id: "convention",
      title: "Convention & Investiture 2027",
      date: "",
      dateConfirmed: false,
      description: "Our 40th anniversary convention and the investiture of the next board.",
      image: "",
      button: { label: "Register", url: "" },
      tone: "dark"
    },
    {
      id: "impact-summit",
      title: "IMPACT Summit",
      date: "To be confirmed",
      dateConfirmed: true,                         // true so the card shows just "To be confirmed"
      description: "Our flagship gathering for students, speakers and partners.",
      image: "",
      button: { label: "Register interest", url: "" },
      tone: "blue"
    }
  ],

  /* ---------- TESTIMONIALS (Home & Join pages) ----------
     Get written consent from each person before adding them. */
  testimonials: [
    // { quote: "…", name: "Ada Okafor", detail: "Systems Engineering · Joined 2025", photo: "assets/photos/ada.jpg" },
  ],

  /* ---------- PARTNERS (Home & Partner pages) ----------
     Only list organisations Sponsorship & Partnership has cleared for public use. */
  partners: [
    { name: "Women Advocates Research & Documentation Centre (WARDC)", logo: "assets/partners/wardc.png", url: "" },
    { name: "Centre for Women's Health and Information (CEWHIN)", logo: "assets/partners/cewhin.png", url: "" },
    { name: "Flo Haven Initiative", logo: "assets/partners/flo-haven.png", url: "" },
    { name: "Cysters", logo: "assets/partners/cysters.png", url: "" },
    { name: "The Cardio Health", logo: "assets/partners/cardio-health.png", url: "" },
    { name: "ICHAD UNILAG", logo: "assets/partners/ichad.png", url: "" },
    { name: "234Project Foundation", logo: "assets/partners/234project.png", url: "" },
    { name: "Rotaract Club of Lagos", logo: "assets/partners/rotaract-lagos.png", url: "" },
    { name: "Zannytecture Recycling Company Limited", logo: "assets/partners/zannytecture.png", url: "" }
  ],

  /* ---------- LEADERSHIP (Leadership page) ----------
     Modelled on jci.cc's Board of Directors page (year tabs) and its
     HQ Organisational Structure page (offices > directorates > teams).

     HOW TO UPDATE
     - Each board year lives under boards["YYYY/YY"]. Add a new year at the
       TOP and set currentBoard to it. Old years stay online as an archive.
     - people: everyone on that board. id must be unique (no spaces).
     - photo: portrait headshot, same background for everyone, ideally
       600x800px, e.g. "assets/board/2026/atiku.jpg". Leave "" for initials.
       Round photos (structure, area pages) use a square, face-centred copy with
       the same name ending in -sq.jpg (e.g. atiku-sq.jpg, 320x320). If it is
       missing, the full photo is used instead.
     - structure: who reports to whom. "lead" and "director" use people ids.
       team: names of members in that directorate (optional).          */
  currentBoard: "2026/27",
  boards: {
    "2026/27": {
      theme: "IMPACT",
      themeLine: "Inclusion · Mentorship · Practical Skills · Accountability · Community · Transformation",
      people: [
        // Executive
        { id: "president", name: "Abdulbasit Oluwatobi Bello", title: "President", photo: "assets/board/2026/president.jpg", linkedin: "" },
        { id: "ipp", name: "Ibukunoluwa David-Oluwole", title: "Immediate Past President", photo: "assets/board/2026/ipp.jpg", linkedin: "" },
        { id: "evp", name: "AbdulMalik Omodolapo Atiku", title: "Executive Vice President", photo: "assets/board/2026/evp.jpg", linkedin: "" },
        { id: "vp-ib", name: "Oluwatoyin Esther Adewale", title: "Vice President (Individual and Business)", photo: "assets/board/2026/vp-ib.jpg", linkedin: "" },
        { id: "vp-ic", name: "Simisola Naomi Babatunde", title: "Vice President (International and Community)", photo: "assets/board/2026/vp-ic.jpg", linkedin: "" },
        { id: "glc", name: "Jesujuwon Gabriel Fasina", title: "General Legal Counsel", photo: "assets/board/2026/glc.jpg", linkedin: "" },
        { id: "gs", name: "Blessing Alere", title: "General Secretary", photo: "assets/board/2026/gs.jpg", linkedin: "" },
        { id: "treasurer", name: "Hadeezah Munirudeen", title: "Treasurer", photo: "assets/board/2026/treasurer.jpg", linkedin: "" },
        // Directors, chairs and officers
        { id: "special-duties", name: "Elizabeth Molade", title: "Director of Special Duties", photo: "assets/board/2026/special-duties.jpg", linkedin: "" },
        { id: "alumni", name: "Fatimah Aderinale", title: "Director of Alumni Affairs", photo: "assets/board/2026/alumni.jpg", linkedin: "" },
        { id: "ags", name: "Glory Ajao", title: "Assistant General Secretary", photo: "assets/board/2026/ags.jpg", linkedin: "" },
        { id: "ea", name: "Oluwadamilola Farinde", title: "Executive Assistant to the President", photo: "assets/board/2026/ea.jpg", linkedin: "" },
        { id: "ad", name: "Precious Adeeyo", title: "Director of Awards and Documentation", photo: "assets/board/2026/ad.jpg", linkedin: "" },
        { id: "pp1", name: "Emmanuella Emordi", title: "Director of Programs and Projects 1", photo: "assets/board/2026/pp1.jpg", linkedin: "" },
        { id: "pp2", name: "Roheematulah Hamzah", title: "Director of Programs and Projects 2", photo: "assets/board/2026/pp2.jpg", linkedin: "" },
        { id: "sp", name: "Ibraheem Adejumo", title: "Director of Sponsorship and Partnership", photo: "assets/board/2026/sp.jpg", linkedin: "" },
        { id: "mc1", name: "Fathia Ayinde", title: "Director of Media and Communications 1", photo: "assets/board/2026/mc1.jpg", linkedin: "" },
        { id: "mc2", name: "Joshua Simeon-Popoola", title: "Director of Media and Communications 2", photo: "assets/board/2026/mc2.jpg", linkedin: "" },
        { id: "eic", name: "Temiloluwa Ogunrinbokun", title: "Editor-In-Chief", photo: "assets/board/2026/eic.jpg", linkedin: "" },
        { id: "anniv", name: "Felicia Kofoworola Arogundade", title: "Chairman, Anniversary and Convention Committee", photo: "assets/board/2026/anniv.jpg", linkedin: "" },
        { id: "sports", name: "Jonathan Odunlade", title: "Chairman, Sport Committee", photo: "assets/board/2026/sports.jpg", linkedin: "" },
        { id: "welfare", name: "Victoria Bassey", title: "Director of Welfare", photo: "assets/board/2026/welfare.jpg", linkedin: "" },
        { id: "mg1", name: "Munachi Ezeani", title: "Director of Membership and Growth 1", photo: "assets/board/2026/mg1.jpg", linkedin: "" },
        { id: "mg2", name: "Fred Ezeji", title: "Director of Membership and Growth 2", photo: "assets/board/2026/mg2.jpg", linkedin: "" },
        { id: "skills", name: "Ameerat Shifatu", title: "Director of Skills and Development", photo: "assets/board/2026/skills.jpg", linkedin: "" },
        { id: "ctt", name: "Robinson Goodness", title: "Director of Conference, Travels and Tours", photo: "assets/board/2026/ctt.jpg", linkedin: "" }
      ],

      /* Leadership tier: shown as a row, first person highlighted. */
      leadershipTier: {
        intro: "The President leads the board. The Executive Committee works alongside them to run the LO and supervise the directorates below.",
        lead: "president",
        others: ["ipp", "evp", "vp-ib", "vp-ic", "glc", "gs", "treasurer"]
      },

      /* Offices: each is a numbered panel, following the 2026/27 Directors' JD.
         Each unit is a directorate, committee or office; the text in
         description is the portfolio in brackets from the JD. */
      offices: [
        {
          name: "Office of the President",
          description: "The President controls and supervises the LO, presides at General Assembly and Board meetings, and represents JCIN UNILAG in all instances.",
          lead: "president",
          units: [
            { name: "Secretariat", description: "Notices, agendas, minutes, annual report and LO property.", director: "gs", team: [{ name: "Glory Ajao", role: "Assistant General Secretary" }] },
            { name: "General Legal Counsel", description: "Parliamentarian to the Board and General Assembly; guardian of the constitution.", director: "glc", team: [], solo: true },
            { name: "Treasury", description: "Books of account, dues, disbursements and financial reports.", director: "treasurer", team: [], solo: true },
            { name: "Special Duties", description: "Protocol, Contingencies, Ad Hoc, Venues, General Assembly.", director: "special-duties", team: [] },
            { name: "Anniversary and Convention Committee", description: "Plans and delivers the Anniversary and Convention, marking the 40th Anniversary this year.", director: "anniv", team: [] },
            { name: "Executive Assistant", description: "Administrative support to the President, and liaison with directors, members and stakeholders.", director: "ea", team: [], solo: true },
            { name: "Alumni Affairs", description: "Inform, Interaction, Database, Engage. Now under the Office of the President.", director: "alumni", team: [] }
          ]
        },
        {
          name: "Office of the Executive Vice President",
          description: "The EVP oversees general operations and membership growth, monitors and coordinates the LO's programmes, supervises the other Vice Presidents, and stands in for the President when needed.",
          lead: "evp",
          units: [
            { name: "Programs and Projects 1", description: "Internal Projects, Planning and Execution.", director: "pp1", team: [] },
            { name: "Programs and Projects 2", description: "External Invitations, Trainings, Non-LO Events.", director: "pp2", team: [] },
            { name: "Sponsorship and Partnership", description: "Sponsorship, Partnership, Funds.", director: "sp", team: [] },
            { name: "Awards and Documentation", description: "Issuing Awards, Award Filing, Documentation.", director: "ad", team: [] },
            { name: "Sport Committee", description: "Sporting activities, inter-LO fixtures, equipment and venues.", director: "sports", team: [] },
            { name: "Vice Presidents", description: "The EVP supervises the activities of the other Vice Presidents. Their directorates are listed in offices 03 and 04.", director: "vp-ib", leadLabel: "Vice President", team: [{ name: "Simisola Naomi Babatunde", role: "Vice President (International and Community)", label: "Vice President" }], solo: true }
          ]
        },
        {
          name: "Office of the Vice President (Individual and Business)",
          description: "Responsible for the general branding, reputation and publicity of the LO, and for promoting activities in the JCI Areas of Opportunity assigned by the President.",
          lead: "vp-ib",
          units: [
            { name: "Media and Communications 1", description: "Publicity, Community Management, Audience Engagement, PR, Content Creation.", director: "mc1", team: [] },
            { name: "Media and Communications 2", description: "Branding, Content Creation, Graphics Design, Design Identity.", director: "mc2", team: [] },
            { name: "Editorial", description: "Newsletter, Article Writing/Blog Content, Magazine.", director: "eic", team: [] },
            { name: "Welfare", description: "General Welfare, Feeding, Member Checkups.", director: "welfare", team: [] }
          ]
        },
        {
          name: "Office of the Vice President (International and Community)",
          description: "Plans and coordinates all training, development and skill-up activities, and promotes activities in the JCI Areas of Opportunity assigned by the President.",
          lead: "vp-ic",
          units: [
            { name: "Membership and Growth 1", description: "Publicity, Awareness, Training, Recruitment.", director: "mg1", team: [] },
            { name: "Membership and Growth 2", description: "Database, Engagement, Retention.", director: "mg2", team: [] },
            { name: "Skills and Development", description: "Training, Development, Members Upskilling.", director: "skills", team: [] },
            { name: "Conference, Travels and Tours", description: "Conference, Travels, Tours, Transportation.", director: "ctt", team: [] }
          ]
        }
      ]
    },

    "2025/26": {
      theme: "REACH",
      themeLine: "Retention · Empowerment · Awareness · Collaboration · Home",
      archived: true,      // past board: photos and titles only, no organisational structure
      people: [
        { id: "president", name: "Ibukunoluwa Korede David-Oluwole", title: "President", photo: "assets/board/2025/korede-ibukunoluwa-david-oluwole.jpg", linkedin: "" },
        { id: "ipp", name: "Isaac Temitope Ajenifuja", title: "Immediate Past President", photo: "assets/board/2025/isaac-temitope-ajenifuja.jpg", linkedin: "" },
        { id: "evp", name: "Oyinkansola Oyindamola Afolabi", title: "Executive Vice President", photo: "assets/board/2025/oyinkansola-oyindamola-afolabi.jpg", linkedin: "" },
        { id: "vp-ib", name: "Cynthia Adeagbo Ajagunna", title: "Vice President (Individual and Business)", photo: "assets/board/2025/cynthia-adeagbo-ajagunna.jpg", linkedin: "" },
        { id: "vp-ic", name: "Kaosara Temitope Ayinde", title: "Vice President (International and Community)", photo: "assets/board/2025/kaosara-temitope-ayinde.jpg", linkedin: "" },
        { id: "glc", name: "Olamide Odunayo Salami", title: "General Legal Counsel", photo: "assets/board/2025/olamide-odunayo-salami.jpg", linkedin: "" },
        { id: "gs", name: "Faith Oluwapelumi Babalola", title: "General Secretary", photo: "assets/board/2025/faith-oluwapelumi-babalola.jpg", linkedin: "" },
        { id: "treasurer", name: "Bello Oluwatobi Abdulbasit", title: "Treasurer", photo: "assets/board/2025/bello-oluwatobi-abdulbasit.jpg", linkedin: "" },
        { id: "ags", name: "Hadizah Morolake Munirudeen", title: "Assistant General Secretary", photo: "assets/board/2025/hadizah-morolake-munirudeen.jpg", linkedin: "" },
        { id: "ea", name: "Fatimah Aderinale", title: "Executive Assistant to the President", photo: "assets/board/2025/fatimah-aderinale.jpg", linkedin: "" },
        { id: "special-duties", name: "Favour Okonti", title: "Director of Special Duties", photo: "assets/board/2025/favour-okonti.jpg", linkedin: "" },
        { id: "alumni", name: "Felicia Kofoworola Arogundade", title: "Director of Alumni Affairs", photo: "assets/board/2025/felicia-kofoworola-arogundade.jpg", linkedin: "" },
        { id: "ad", name: "Adesanya Ayomide", title: "Director of Awards and Documentation", photo: "assets/board/2025/adesanya-ayomide.jpg", linkedin: "" },
        { id: "pp1", name: "Adesanya Taiwo", title: "Director of Programs and Projects 1", photo: "assets/board/2025/adesanya-taiwo.jpg", linkedin: "" },
        { id: "pp2", name: "Atiku AbdulMalik Omodolapo", title: "Director of Programs and Projects 2", photo: "assets/board/2025/atiku-abdulmalik-omodolapo.jpg", linkedin: "" },
        { id: "sp", name: "Gabriel Oluwatobiloba Olowu", title: "Director of Sponsorship and Partnership", photo: "assets/board/2025/gabriel-oluwatobiloba-olowu.jpg", linkedin: "" },
        { id: "bc1", name: "Fagbemi Taiwo", title: "Director of Brands and Communications 1", photo: "assets/board/2025/fagbemi-taiwo.jpg", linkedin: "" },
        { id: "bc2", name: "Ayomiposi Opeyemi Adekanmbi", title: "Director of Brands and Communications 2", photo: "assets/board/2025/ayomiposi-opeyemi-adekanmbi.jpg", linkedin: "" },
        { id: "eic", name: "Excel Ojemen", title: "Editor-In-Chief", photo: "assets/board/2025/excel-ojemen.jpg", linkedin: "" },
        { id: "welfare", name: "Adeoye Williams", title: "Director of Welfare", photo: "assets/board/2025/adeoye-williams.jpg", linkedin: "" },
        { id: "mg1", name: "Jesujuwon Gabriel Fasina", title: "Director of Membership and Growth 1", photo: "assets/board/2025/jesujuwon-gabriel-fasina.jpg", linkedin: "" },
        { id: "mg2", name: "Naomi Simisola Babatunde", title: "Director of Membership and Growth 2", photo: "assets/board/2025/naomi-simisola-babatunde.jpg", linkedin: "" },
        { id: "skills", name: "Oluwatoyin Esther", title: "Director of Skills and Development", photo: "assets/board/2025/oluwatoyin-esther.jpg", linkedin: "" },
        { id: "ctt", name: "Jonathan Odunlade", title: "Director of Conference, Travels and Tours", photo: "assets/board/2025/jonathan-odunlade.jpg", linkedin: "" }
      ],
      offices: []
    }
  },

  /* ---------- PROJECTS (Projects page) ----------
     One entry per project, newest year first. Only use figures from the
     official project reports. Leave out money amounts and partner names
     unless they have been cleared for public use.
     category: "Education" | "Health" | "Community" | "Membership & Experience"
     photo: landscape photo, e.g. "assets/projects/educate-a-child.jpg"   */
  projects: [
    { year: "2025/26", date: "Nov 2025 – Feb 2026", name: "Educate A Child", category: "Education",
      summary: "Five weeks of free tutoring in 22 subjects at Bright Achievers Academy, Bariga, an outreach day with mentorship sessions, and a bookshelf of 300+ books left at the school. The team also trained the students for a debate competition, which they went on to win.",
      stat: "516+", statLabel: "students reached",
      chairs: "Temiloluwa Oluwatimilehin and Princess Ellis (Outreach); Shulamite Tohabru and Jessica Ezeoke (Tutoring)", photo: "assets/projects/educate-a-child.jpg" },
    { year: "2025/26", date: "May 2026", name: "Clean the Community", category: "Community",
      summary: "Our first environmental project, themed Zero Waste. Environmental talks for students at CMS Grammar School, Bariga, 15 waste and recycling bins donated, and a clean-up of Bariga Marketplace.",
      stat: "500+", statLabel: "students · 15 bins donated",
      chairs: "Akinremi Oluwajuwonlo Daniel and Molade Elizabeth Omolara", photo: "assets/projects/clean-the-community.jpg" },
    { year: "2025/26", date: "June 2026", name: "Her Cycle, Her Health", category: "Health",
      summary: "Menstrual health education for girls and boys at Akoka Junior Secondary School. Over 300 girls received sanitary pads and flow trackers, and the school now has a Pad Bank stocked with 200 pads.",
      stat: "335", statLabel: "students reached",
      chairs: "Olayele Rachael and Dada Oretoluwafunmi", photo: "assets/projects/her-cycle-her-health.jpg" },
    { year: "2025/26", date: "June 2026", name: "Blood and Wellness Drive", category: "Health",
      summary: "Redesigned from a blood drive into a wellness day: free health screenings, talks on youth health and stress, blood donation awareness, and first aid and hands-only CPR training.",
      stat: "135", statLabel: "participants · 95 screened",
      chairs: "Korede Favour, Samuel Okoh and Olayanju Oluwabusayo", photo: "assets/projects/blood-and-wellness-drive.jpg" },
    { year: "2025/26", date: "June 2026", name: "Mental Health Awareness", category: "Health",
      summary: "A webinar on Prioritising Mental Wellbeing in Academic Spaces, covering academic pressure, burnout and coping, with an anonymous question box so students could ask freely.",
      stat: "2", statLabel: "expert speakers",
      chairs: "Mercy Ajayi and Babalola Rhoda", photo: "assets/projects/mental-health-awareness.jpg" },
    { year: "2025/26", date: "June 2026", name: "Public Speaking & Spelling Bee", category: "Education",
      summary: "We wrote the rules, scoring, topics and word list, sourced the judges and ran scoring and timekeeping for a campus public speaking competition and spelling bee.",
      stat: "25", statLabel: "competitors · 100+ audience",
      chairs: "", photo: "assets/projects/public-speaking-spelling-bee.jpg" },
    { year: "2025/26", date: "Dec 2025", name: "Matriculation Awareness", category: "Community",
      summary: "Members and volunteers welcomed new students across campus during matriculation, introducing them to JCIN UNILAG one conversation at a time.",
      stat: "", statLabel: "",
      chairs: "Umoinyang Ekopema and Olaleye Phoebe", photo: "assets/projects/matriculation-awareness.jpg" },
    { year: "2025/26", date: "Nov 2025", name: "Back-to-School Hangout", category: "Membership & Experience",
      summary: "The first project of the year: a team-based day of games and fun at UBA Park, themed Sun, Snacks and Fun, open to members and friends.",
      stat: "90", statLabel: "attendees",
      chairs: "Dada Oretoluwafunmi Praise and Akinremi Oluwajuwonlo Daniel", photo: "assets/projects/back-to-school-hangout.jpg" },
    { year: "2025/26", date: "Feb 2026", name: "Valentine Project", category: "Membership & Experience",
      summary: "Celebrating community love through kindness, connection and service: acts of kindness on campus, letters of love, a gift exchange, and a movie and karaoke night.",
      stat: "6", statLabel: "activities in one week",
      chairs: "Ajao Glory and Emordi Emmanuella", photo: "assets/projects/valentine-project.jpg" },
    { year: "2025/26", date: "June 2026", name: "Sports Day", category: "Membership & Experience",
      summary: "An inter-organisation sports day with three invited student organisations: football, basketball, track races and indoor games. Our teams won male football, female football and basketball.",
      stat: "3/3", statLabel: "team titles won",
      chairs: "Bisi and Isaac", photo: "assets/projects/sports-day.jpg" },
    { year: "2025/26", date: "Feb 2026", name: "Programs & Projects Team Hangout", category: "Membership & Experience",
      summary: "Gather and Groove: a day of games and bonding at Lagoon Front for the Programs & Projects team.",
      stat: "26", statLabel: "members",
      chairs: "Giwa Taiwo Hameedah and Simisola Maymunah", photo: "assets/projects/team-hangout.jpg" },
    { year: "2025/26", date: "Aug 2026", name: "39th Convention & 40th Investiture", category: "Membership & Experience",
      summary: "The finale of the year, themed REACH: A Legacy of Excellence. An awards night for board members, project chairs, team members and rookies, a celebration of the Class of 2026, and the investiture of the 2026/27 board.",
      stat: "169", statLabel: "awards · 122 attendees",
      chairs: "Joy Oluwakanyinsola Abel and Taiwo Olayiwola", photo: "assets/projects/convention.jpg" }
  ],

  /* This year's planned projects (from the 2026/27 plans of action). */
  upcomingProjects: [
    { category: "Education", names: ["Educate A Child", "Back-to-School Hangout", "Public Speaking & Spelling Bee"] },
    { category: "Health", names: ["Blood & Wellness Drive", "Her Cycle, Her Health", "Mental Health Awareness", "Cardio Health Partnership"] },
    { category: "Community", names: ["Clean the Community", "Matriculation Awareness"] },
    { category: "Membership & Experience", names: ["Valentine Project", "Sports Day", "JCIN UNILAG Week"] },
    { category: "Legacy", names: ["40th Anniversary & Convention", "Alumni engagement"] }
  ],

  /* ---------- AREAS OF OPPORTUNITY (one page each) ----------
     individual-development.html, business-entrepreneurship.html,
     community-impact.html, international-cooperation.html.
     offer:  what members can take part in this year (from the 2026/27 plans of action).
             when: timeline as planned. ask: the subject line used when a member clicks the button.
     record: what we did last year (from the 2025/26 project reports).
     projects: names from the PROJECTS list below, shown as project cards.
     contacts: board ids (see LEADERSHIP) for the "Who to talk to" row.
     Add a link to an offer with url: "https://..." and the button goes straight there. */
  areas: {
    individual: {
      page: "individual-development.html",
      n: "01", title: "Individual Development", short: "Trainings & Mentorship",
      photo: "assets/photos/menu-individual.jpg",
      lead: "Trainings, mentorship and real responsibility, so every member leaves with skills they can name.",
      intro: "JCI calls this the first Area of Opportunity: helping young people grow as people and as leaders. At JCIN UNILAG that means hands-on training, a mentor who checks in, and the chance to lead a real team on a real project. Pick what you need below and tell us; we'll point you to the next session.",
      offer: [
        { name: "IMPACT Skills Academy", when: "Nov 2026 – Apr 2027", text: "Hands-on workshops in public speaking, project management, digital and AI tools, and personal branding.", ask: "IMPACT Skills Academy" },
        { name: "JCI Academy training & certification", when: "Jan – Mar 2027", text: "Official JCI Academy modules and Train-the-Trainer sessions, with a certificate when you complete them.", ask: "JCI Academy training and certification" },
        { name: "IMPACT Mentorship Circles", when: "Nov 2026 – Apr 2027", text: "Six-month mentorship cycles: you're matched with a mentor, set goals on a goal sheet and check in every month.", ask: "Mentorship Circles" },
        { name: "Free Mentorship Class", when: "Nov 2026 – Apr 2027", text: "A mentorship class open to every member, at no cost.", ask: "the Free Mentorship Class" },
        { name: "Leadership Fireside Chats", when: "Monthly, Nov – Jun", text: "Honest conversations with business, community and JCI leaders, in person and online.", ask: "Leadership Fireside Chats" },
        { name: "Project Shadowing & Project Lab", when: "Dec 2026 – May 2027", text: "New members shadow a project lead on a live project, then co-lead a task. Teams also run mini-projects using JCI's Plan-Do-Review method.", ask: "Project Shadowing and Project Lab" },
        { name: "Project management training", when: "Once a semester", text: "Work plans, timelines, delegation, risk and reporting: the practical side of running a project.", ask: "Project management training" },
        { name: "Member-led workshops", when: "Nov 2026 – May 2027", text: "Good at something? Teach it. Members run workshops for fellow members.", ask: "Running a member-led workshop" }
      ],
      record: [
        { stat: "65", text: "people trained in CPR and emergency response at the Blood and Wellness Drive." },
        { stat: "2", text: "training sessions for Educate A Child tutors on classroom management and leadership, both with full attendance." },
        { stat: "1", text: "online training for Matriculation Awareness volunteers on confident engagement, pitching and handling rejection." }
      ],
      projects: ["Educate A Child", "Public Speaking & Spelling Bee", "Blood and Wellness Drive"],
      contacts: ["vp-ic", "skills", "pp1", "pp2"]
    },
    business: {
      page: "business-entrepreneurship.html",
      n: "02", title: "Business & Entrepreneurship", short: "Career Clinics & Internships",
      photo: "assets/photos/menu-business.jpg",
      lead: "Career clinics, internships and real sponsor pitches, linking campus leadership to the working world.",
      intro: "JCI's second Area of Opportunity is about preparing young people for work and enterprise. This year we're building links with firms and NGOs so members can sharpen their CVs, meet employers and find internships, and we're putting members in the room when we pitch to sponsors. Pick what you need below and tell us.",
      offer: [
        { name: "Career clinics", when: "Feb – Jun 2027", text: "Sessions with partner firms and NGOs on careers, interviews and getting your first role.", ask: "Career clinics" },
        { name: "CV & LinkedIn clinics", when: "Feb – Jun 2027", text: "Get your CV reviewed and your LinkedIn profile sharpened so employers can find you.", ask: "CV and LinkedIn clinics" },
        { name: "Internships & opportunities", when: "Feb – Jun 2027", text: "We're partnering with firms and NGOs to open internships and opportunities to members. Register your interest and we'll share them as they come in.", ask: "Internships and opportunities" },
        { name: "Sponsorship & pitching skills", when: "Throughout the year", text: "Learn prospect research, sponsorship writing, outreach, pitching and reporting, and sit in on real sponsor meetings with a debrief afterwards.", ask: "Sponsorship and pitching skills" },
        { name: "Financial literacy sessions", when: "Once a semester", text: "Practical money skills, delivered with partner organisations.", ask: "Financial literacy sessions" },
        { name: "Leadership Fireside Chats", when: "Monthly, Nov – Jun", text: "Monthly conversations with business and community leaders about how they built their careers.", ask: "Leadership Fireside Chats" }
      ],
      record: [
        { stat: "20+", text: "organisations worked with across our 2025/26 projects, from NGOs and health bodies to a recycling company and a bank." },
        { stat: "1", text: "AI and workforce-readiness workshop co-hosted with a fellow JCI local organisation in Lagos." },
        { stat: "15", text: "external engagements with partners, chapters and programmes." }
      ],
      projects: [],
      partnerNote: "Are you an employer or organisation? Offer an internship, run a career clinic or host a session for our members.",
      contacts: ["vp-ib", "sp", "pp1", "pp2"]
    },
    community: {
      page: "community-impact.html",
      n: "03", title: "Community Impact", short: "Community Projects",
      photo: "assets/photos/menu-community.jpg",
      lead: "Projects with schools, markets and communities around Lagos that leave something lasting behind.",
      intro: "JCI's third Area of Opportunity is about solving real problems where we live. Every year our members plan, fund and deliver projects for the campus and the wider community. Here is what's planned this year and what we delivered last year.",
      joinOnly: true,                              // no interest buttons: project roles are for members only
      planned: ["Educate A Child", "Her Cycle, Her Health", "Blood & Wellness Drive", "Mental Health Awareness", "Cardio Health Partnership", "Clean the Community", "Matriculation Awareness", "Public Speaking & Spelling Bee"],
      record: [
        { stat: "2,000+", text: "direct beneficiaries across schools, marketplaces and the university community in 2025/26." },
        { stat: "2", text: "lasting legacies: the Educate A Child Bookshelf and the Her Cycle, Her Health Pad Bank." },
        { stat: "100+", text: "volunteers mobilised across the year's projects." }
      ],
      projects: ["Educate A Child", "Clean the Community", "Her Cycle, Her Health", "Blood and Wellness Drive", "Mental Health Awareness", "Matriculation Awareness"],
      contacts: ["evp", "pp1", "pp2"]
    },
    international: {
      page: "international-cooperation.html",
      n: "04", title: "International Cooperation", short: "Conventions & Competitions",
      photo: "assets/photos/menu-international.jpg",
      lead: "Conventions, competitions and a network that reaches across Nigeria and the 100+ countries of JCI.",
      intro: "JCI's fourth Area of Opportunity connects members beyond their own campus. As a JCIN UNILAG member you belong to JCI Nigeria and to a global network, which means conferences to attend, other local organisations to compete against and learn from, and our own convention every year. Pick what you need below and tell us.",
      offer: [
        { name: "Conferences & conventions", when: "Through the year", text: "Travel with the LO to JCI Nigeria conferences and conventions. The Conference, Travels and Tours directorate handles registration, travel and transport.", ask: "Attending a JCI conference or convention" },
        { name: "Inter-LO competitions", when: "Through the year", text: "Represent JCIN UNILAG in quizzes, debates and other competitions against other local organisations and student bodies.", ask: "Representing JCIN UNILAG in competitions" },
        { name: "Inter-LO sports fixtures", when: "Through the year", text: "Play for JCIN UNILAG in fixtures against other organisations, organised by the Sport Committee.", ask: "Inter-LO sports fixtures" },
        { name: "Convention & Investiture 2027", when: "Date to be announced", text: "Our 40th anniversary convention and the investiture of the next board. Help plan it or come and celebrate.", ask: "Convention and Investiture 2027", url: "events.html#convention" },
        { name: "Networking at external programmes", when: "All year", text: "Members who attend external JCI programmes, conferences and partner events are encouraged to connect with experienced Jaycees and bring the lessons home.", ask: "External programmes and networking" }
      ],
      record: [
        { stat: "1st", text: "place at the LASU Quiz competition." },
        { stat: "2nd", text: "place at the IHOC competition." },
        { stat: "3/3", text: "team titles at our inter-organisation Sports Day: male football, female football and basketball." },
        { stat: "169", text: "awards presented at the 39th Convention & 40th Investiture, with 122 attendees." }
      ],
      projects: ["39th Convention & 40th Investiture", "Sports Day"],
      contacts: ["vp-ic", "ctt", "anniv", "sports"]
    }
  },

  /* ---------- PAST PRESIDENTS (Leadership page) ----------
     Newest first. Alumni Affairs to complete the full list. */
  pastPresidents: [
    // Newest first. To add a photo: save a square one in assets/past/ and add  photo: "assets/past/file-name.jpg"
    { name: "Ibukunoluwa Korede David-Oluwole", year: "2025", photo: "assets/past/ibukunoluwa-david-oluwole.jpg" },
    { name: "Isaac Temitope Ajenifuja", year: "2024", photo: "assets/past/isaac-ajenifuja.jpg" },
    { name: "Risqat Yosola Fijabi", year: "2023" },
    { name: "Taiwo Emmanuel", year: "2022" },
    { name: "Gbolabo Femi-Jolayemi", year: "2020/21", photo: "assets/past/gbolabo-femi-jolayemi.jpg" },
    { name: "Olamide Ogunfiditimi", year: "2019", photo: "assets/past/olamide-ogunfiditimi.jpg" },
    { name: "Oladipupo Oyekanmi", year: "2018" },
    { name: "Dennis Akinyelure", year: "2016/17" },
    { name: "Taiwo Oladele Adeshola", year: "2015" },
    { name: "Ọlálékan Baiyewunmi", year: "2014", photo: "assets/past/olalekan-baiyewunmi.jpg" },
    { name: "David Ekughum", year: "2013", photo: "assets/past/david-ekugum.jpg" },
    { name: "Ibhadighi Ogudo Abosede", year: "2012" },
    { name: "Ajibade Temitayo", year: "2011", photo: "assets/past/ajibade-temitayo.jpg" },
    { name: "Alli Oladipupo", year: "2010" },
    { name: "Adenike Balogun", year: "2009", photo: "assets/past/adenike-balogun.jpg" },
    { name: "Earnest Victor", year: "2008", photo: "assets/past/earnest-victor.jpg" },
    { name: "Olatunji Ola Davies", year: "2007", photo: "assets/past/olatunji-ola-davies.jpg" },
    { name: "Ogunbola Oladapo", year: "2006" },
    { name: "Obomeghie Abdulrahman", year: "2005" },
    { name: "Onuvughe Aghogho", year: "2004", photo: "assets/past/onuvughe-aghogho.jpg" },
    { name: "Chidi Onyeabo", year: "2003", photo: "assets/past/chidi-onyeabo.jpg" },
    { name: "Olanrewaju Oluwarotimi", year: "2002" },
    { name: "Babatunde Majekodunmi", year: "2000/01" },
    { name: "JCI (Sen) Adeolu Adeniyi", year: "1999" },
    { name: "Bolarinwa Lawal", year: "1998" },
    { name: "Ganiyu Tiamiyu", year: "1997" },
    { name: "Ayodele Sulaimon", year: "1996" },
    { name: "Adebisi Adedamola", year: "1996" },
    { name: "Olumide Jones", year: "1995" },
    { name: "Gbenga T. Idowu", year: "1994", photo: "assets/past/gbenga-idowu.jpg" },
    { name: "JCI (Sen) Kunbi Wuraola", year: "1991", photo: "assets/past/kunbi-wuraola.jpg" },
    { name: "Abimbola Odunsi", year: "1990" },
    { name: "Olayemi Balogun", year: "1989" },
    { name: "Shade Adesanya", year: "1989" },
    { name: "Olaniyi Vera-Cruz", year: "1988" },
    { name: "Paschal Madu", year: "1988", photo: "assets/past/paschal-madu.jpg" },
    { name: "Segun Adebo", year: "1987" },
    { name: "Lanre Rotimi", year: "1986" },
    { name: "Lamikanra Dejo", year: "1985", photo: "assets/past/lamikanra-dejo.jpg" }
  ],

  /* ---------- HISTORY (About page) ----------
     From Alumni Affairs / Anniversary & Convention Committee. */
  foundedYear: "",
  milestones: [
    // { year: "1987", text: "JCIN UNILAG chartered as a local organisation of JCI Nigeria." },
  ]
};
