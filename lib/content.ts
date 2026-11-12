export const site = {
  brand: "iConFIRM",
  shortName: "iConFIRM 2.0",
  fullName:
    "2nd International Conference on Fundamental and Industrial Research in Materials",
  tagline:
    "Bridging Fundamental Discoveries and Industrial Applications in Metallurgy and Materials Science",
  industryHeadline: "Your Industry · Our Research Community",
  industrySubline: "Explore collaboration · Exchange expertise · Evolve together",
  dates: "December 6–9, 2027",
  datesShort: "6–9 Dec 2027",
  venue: "Indian Institute of Technology Ropar, India",
  venueShort: "IIT Ropar, Rupnagar, Punjab",
  department: "Department of Metallurgical and Materials Engineering (MME)",
  departmentShort: "Department of Metallurgical and Materials Engineering",
  institute: "Indian Institute of Technology Ropar",
  email: "iconfirm2.0@iitrpr.ac.in",
  website: "https://iconfirm.iitrpr.ac.in",
  deptWebsite: "https://mme.iitrpr.ac.in/",
  address:
    "Department of Metallurgical and Materials Engineering, IIT Ropar, Rupnagar, Punjab – 140001, India",
  builtBy: "Xstoxservices Technologies Private Limited",
  builtByUrl: "https://www.xstoxservices.com/",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/committee", label: "Committee" },
  { href: "/speakers", label: "Speakers" },
  { href: "/abstract-submission", label: "Abstract Submission" },
  { href: "/registration", label: "Registration" },
  { href: "/schedule", label: "Schedule" },
  { href: "/important-dates", label: "Important Dates" },
  { href: "/venue-travel", label: "Venue & Travel" },
  { href: "/sponsorships", label: "Sponsorships" },
  { href: "/tourist-attractions", label: "Tourist Attractions" },
  { href: "/contact", label: "Contact Us" },
];

export const heroImages = [
  "/images/campus-aerial-web.jpg",
  "/images/campus-entrance-web.jpg",
  "/images/campus-evening-web.jpg",
  "/images/campus-building-web.jpg",
  "/images/campus-2-web.jpg",
];

export const themes = [
  {
    id: "a",
    title:
      "Advanced Alloy Design, Manufacturing and Processing of Structural Materials",
    points: [
      "Alloy development",
      "Composition–structure–property relationships",
      "Phase transformations",
      "Additive manufacturing",
      "Thermo-mechanical processing of structural materials",
    ],
    color: "#1B6CA8",
    image: "/images/themes/theme1.png",
    imageAlt: "Structural metal component being manufactured in an industrial facility",
  },
  {
    id: "b",
    title: "Mechanical Behaviour and Defect Analysis",
    points: [
      "Mechanical behaviour",
      "Deformation mechanisms",
      "Fracture and fatigue",
      "Failure analysis",
      "Materials performance under demanding service conditions",
    ],
    color: "#C45C26",
    image: "/images/themes/theme3.png",
    imageAlt: "Universal testing machine for mechanical behaviour analysis",
  },
  {
    id: "c",
    title: "Advanced Characterization Across Length Scales",
    points: [
      "Electron microscopy",
      "Diffraction techniques",
      "In-situ characterization",
      "Microstructural analysis",
      "Multiscale investigation of materials",
    ],
    color: "#5B4B8A",
    image: "/images/themes/theme_4.png",
    imageAlt: "Scanning electron microscopy of layered nanomaterials",
  },
  {
    id: "d",
    title: "Computational Modelling and Machine Learning in Materials Science",
    points: [
      "Process modelling",
      "Computational materials science",
      "Materials informatics",
      "Data-driven alloy design",
      "Predictive modelling",
    ],
    color: "#B33A3A",
    image: "/images/themes/theme-5.png",
    imageAlt: "Artificial intelligence and machine learning visualisation for materials modelling",
  },
  {
    id: "e",
    title: "Ferrous and Non-Ferrous Metal Extraction and Recycling",
    points: [
      "Extractive metallurgy",
      "Mineral and metal processing",
      "Advanced processing technologies",
      "Recovery of valuable and strategic materials",
      "Energy-efficient processing",
      "Recycling and resource recovery",
      "Circular economy",
    ],
    color: "#2E8B57",
    image: "/images/themes/theme2.png",
    imageAlt: "Scrap metal ready for recycling and recovery",
  },
  {
    id: "f",
    title: "Materials Degradation and Surface Engineering",
    points: [
      "Surface modification",
      "Protective coatings",
      "Corrosion and wear resistance",
      "Materials durability in demanding environments",
    ],
    color: "#0F766E",
    image: "/images/themes/theme-6.png",
    imageAlt: "Weathered metal surface showing corrosion and oxidation",
  },
  {
    id: "g",
    title: "Advanced Functional, Quantum and Nanomaterials",
    points: [
      "Nanostructured materials",
      "Quantum materials",
      "Semiconductors",
      "Energy materials",
      "Magnetic materials",
      "Emerging functional materials",
    ],
    color: "#0F766E",
    image: "/images/themes/theme-7.png",
    imageAlt: "Nanostructured materials and quantum material lattice",
  },
];

export const importantDates = [
  {
    label: "Abstract Submission Opens",
    date: "1 January 2027",
    status: "upcoming" as const,
  },
  {
    label: "Abstract Submission Deadline",
    date: "30 April 2027",
    status: "upcoming" as const,
  },
  {
    label: "Notification of Acceptance",
    date: "15 June 2027",
    status: "upcoming" as const,
  },
  {
    label: "Early Bird Registration Deadline",
    date: "15 July 2027",
    status: "upcoming" as const,
  },
  {
    label: "Final Registration Deadline",
    date: "31 October 2027",
    status: "upcoming" as const,
  },
  {
    label: "Conference Begins",
    date: "6 December 2027",
    status: "upcoming" as const,
  },
  {
    label: "Conference Ends",
    date: "9 December 2027",
    status: "upcoming" as const,
  },
]; 

export const registrationFees = [
  {
    category: "Faculty / Scientists",
    early: "₹ 8,000",
    regular: "₹ 10,000",
  },
  {
    category: "Industry Delegate",
    early: "₹ 10,000",
    regular: "₹ 12,000",
  },
  {
    category: "Postdoctoral Fellow",
    early: "₹ 6,000",
    regular: "₹ 8,000",
  },
  {
    category: "Research Scholar",
    early: "₹ 4,000",
    regular: "₹ 6,000",
  },
  {
    category: "Student (UG / PG)",
    early: "₹ 2,000",
    regular: "₹ 3,000",
  },
  {
    category: "Accompanying Person",
    early: "₹ 3,000",
    regular: "₹ 4,000",
  },
];

export const programme = [
  {
    day: "Day 1",
    date: "Sunday, 6 December 2027",
    items: [
      "Registration",
      "Inauguration",
      "Plenary Lecture 1",
      "Welcome Reception",
    ],
  },
  {
    day: "Day 2",
    date: "Monday, 7 December 2027",
    items: [
      "Technical Sessions (Keynote + Oral)",
      "Poster Session & Exhibition",
    ],
  },
  {
    day: "Day 3",
    date: "Tuesday, 8 December 2027",
    items: [
      "Technical Sessions",
      "Industry Session / Panel Discussion",
      "Conference Dinner",
    ],
  },
  {
    day: "Day 4",
    date: "Wednesday, 9 December 2027",
    items: [
      "Technical Sessions",
      "Valedictory Session",
      "Best Paper Awards",
      "Departure",
    ],
  },
];

export const sponsorshipPackages = [
  {
    tier: "Platinum Sponsor",
    amount: "₹ 12,00,000",
    accent: "#5B6B7A",
    benefits: [
      "Display of logo and name as Platinum Sponsor",
      "One exhibition stall",
      "Registration for six delegates",
      "Two-colour advertisement in souvenir",
      "One invited presentation slot",
      "Logo featured on conference website",
      "One guest lecture in pre-conference workshop",
    ],
  },
  {
    tier: "Diamond Sponsor",
    amount: "₹ 9,00,000",
    accent: "#0A3D62",
    benefits: [
      "Display of logo and name as Diamond Sponsor",
      "One exhibition stall",
      "One-colour advertisement in souvenir",
      "One oral presentation slot",
      "Logo featured on conference website",
    ],
  },
  {
    tier: "Gold Sponsor",
    amount: "₹ 6,00,000",
    accent: "#B8860B",
    benefits: [
      "Display of logo and name as Gold Sponsor",
      "One exhibition stall",
      "Registration for three delegates",
      "Half-page colour advertisement in souvenir",
      "Logo featured on conference website",
    ],
  },
  {
    tier: "Silver Sponsor",
    amount: "₹ 4,00,000",
    accent: "#8A96A3",
    benefits: [
      "Display of logo and name as Silver Sponsor",
      "One exhibition stall",
      "Registration for two delegates",
    ],
  },
  {
    tier: "Bronze Sponsor",
    amount: "₹ 2,00,000",
    accent: "#8B5E3C",
    benefits: [
      "Display of logo and name as Bronze Sponsor",
      "One small exhibition stall",
      "Registration for one delegate",
    ],
  },
];

export const inKindSupport = [
  "Conference Kit & Conference (Gala) Dinner",
  "Inaugural (Welcome) Dinner & Lunch Sponsorship",
  "Best Oral Presentation & Best Poster Awards (for B.Tech, M.Tech & Ph.D)",
  "Benefits agreed with the organising committee",
];

export const committee = {
  leadership: [
    {
      role: "Chief Patron",
      name: "Director, IIT Ropar",
      affiliation: "Indian Institute of Technology Ropar",
    },
    {
      role: "Conference Chair",
      name: "To be announced",
      affiliation: "IIT Ropar",
    },
    {
      role: "Convenor",
      name: "Dr. Avala Lavakumar",
      affiliation: "Department of Metallurgical and Materials Engineering, IIT Ropar",
    },
    {
      role: "Co-Convenors",
      name: "To be announced",
      affiliation: "IIT Ropar",
    },
    {
      role: "Organizing Secretary",
      name: "To be announced",
      affiliation: "IIT Ropar",
    },
  ],
  notes: [
    "Advisory Committee — to be announced",
    "Technical Committee — to be announced",
    "Local Organizing Committee — to be announced",
  ],
};

export const speakers = {
  plenary: [
    {
      name: "To be announced",
      affiliation: "International / National Institution",
      topic: "Plenary lecture details coming soon",
    },
  ],
  keynote: [
    {
      name: "To be announced",
      affiliation: "International / National Institution",
      topic: "Keynote lecture details coming soon",
    },
  ],
  note: "Confirmed speakers from Japan, South Korea, the USA, Europe, and beyond will be announced shortly.",
};

export const touristAttractions = [
  {
    name: "Virasat-e-Khalsa",
    distance: "35 km",
    tag: "Heritage",
    image: "/images/tourist/virasat-e-khalsa.jpg",
    description:
      "A world-famous museum showcasing Sikh heritage, Punjab history, culture, and architecture.",
  },
  {
    name: "Anandpur Sahib",
    distance: "35 km",
    tag: "Spiritual",
    image: "/images/tourist/anandpur-sahib.jpg",
    description:
      "One of the most sacred cities of Sikhism and a major spiritual destination in Punjab.",
  },
  {
    name: "Naina Devi Temple",
    distance: "65 km",
    tag: "Pilgrimage",
    image: "/images/tourist/naina-devi.jpg",
    description:
      "A renowned hilltop temple offering spiritual significance and panoramic mountain views.",
  },
  {
    name: "Bhakra Dam",
    distance: "80 km",
    tag: "Engineering",
    image: "/images/tourist/bhakra-dam1.jpg",
    imageClassName: "object-[center_28%]",
    description:
      "One of India's greatest engineering achievements built across the Sutlej River.",
  },
  {
    name: "Sukhna Lake",
    distance: "45 km",
    tag: "Leisure",
    image: "/images/tourist/sukhna-lake.jpg",
    description:
      "A beautiful urban lake in Chandigarh known for boating, sunsets, and leisure activities.",
  },
  {
    name: "Rock Garden",
    distance: "45 km",
    tag: "Art & Culture",
    image: "/images/tourist/rock-garden.jpg",
    description:
      "A globally admired sculpture garden created from recycled industrial and urban waste.",
  },
  {
    name: "Kasauli",
    distance: "80 km",
    tag: "Hill Station",
    image: "/images/tourist/kasauli.jpg",
    description:
      "A peaceful hill station famous for pine forests, colonial charm, and pleasant weather.",
  },
  {
    name: "Shimla",
    distance: "125 km",
    tag: "Hill Station",
    image: "/images/tourist/shimla.jpg",
    description:
      "The Queen of Hills offering spectacular landscapes, heritage buildings, and vibrant local markets.",
  },
];

export const awards = [
  "Best Paper Award (Student)",
  "Best Poster Award",
  "Young Researcher Award",
  "Industry Innovation Award",
];
