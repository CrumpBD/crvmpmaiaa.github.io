/** Everything we have built, from maiaa.ai/portfolio: client builds first, trades high up, our own photo site last. FRONT picks the five on show on the front page. */
export type Project = {
  slug: string;
  archived?: boolean;
  name: string;
  kind: string;          // shown on the front page cards
  tags: string[];        // shown on the work page
  line: string;
  image: string;         // phone hero, front page
  site: string;          // gallery and work page cover
  capture?: { src: string; alt: string }; // when the cover differs from the product screenshot
  alt: string;
  url: string;
  previewLabel?: string;
  /** a shorter label for the front page index, where a long name would be cut off */
  short?: string;
};

export const ALL_PROJECTS: Project[] = [
  {
    slug: "anfield",
    name: "Anfield",
    kind: "3D seat finder concept",
    tags: ["sport", "3D", "concept"],
    line: "Behind the goal or up by the halfway line? Pick two seats at Anfield and compare the views side by side.",
    image: "/images/work/anfield.webp",
    site: "/images/work/sites/anfield.webp",
    alt: "Anfield at night with the roof in place and the red stadium exterior lit above the surrounding streets",
    url: "/anfield/",
    previewLabel: "Try the seat finder",
  },
  {
    slug: "monfa",
    name: "Monfa Developments",
    short: "Monfa",
    kind: "Construction website concept",
    tags: ["construction", "Liverpool", "motion"],
    line: "Watch a Liverpool terrace gain a kitchen extension, from the first spadeful of earth to the lights above the island.",
    image: "/images/work/monfa.webp",
    site: "/images/work/sites/monfa.webp",
    alt: "Monfa Developments over the back garden of a Liverpool terrace at the start of the build film",
    url: "/monfa/",
    previewLabel: "Watch the build",
  },
  {
    slug: "pete-fowler",
    name: "Pete Fowler",
    kind: "Independent website concept",
    tags: ["art", "music", "interactive"],
    line: "From a beach on the Isles of Scilly to Monsterism Island. Dig through Super Furry Animals sleeves, play a colour keyboard and follow a mural across Cardiff Central.",
    image: "/images/work/pete-fowler.webp",
    site: "/images/work/sites/pete-fowler.webp",
    alt: "Pete Fowler’s name and an eye surrounded by rippling bands of colour above a beach on the Isles of Scilly",
    url: "/petefowler/",
    previewLabel: "Open the full site with a password",
  },
  {
    slug: "villa-sera",
    name: "Villa Sera",
    kind: "Interactive villa tour",
    tags: ["architecture", "3D", "AI film"],
    line: "Start with a floor plan. Put the roof on, cross the pool and follow the last of the sun through a villa on Lake Como.",
    image: "/images/work/villa-sera.webp",
    site: "/images/work/sites/villa-sera.webp",
    alt: "A rose-coloured villa with green shutters and a pool overlooking Lake Como",
    url: "/villa-sera/",
    previewLabel: "Take the tour",
  },
  {
    slug: "portugieser",
    name: "IWC Portugieser Chronograph",
    short: "IWC Portugieser",
    kind: "Independent 3D concept",
    tags: ["watchmaking", "3D", "concept"],
    line: "Scroll through a mechanical chronograph, right down to the moment a pair of tweezers sets a ruby bearing.",
    image: "/images/work/portugieser.webp",
    site: "/images/work/sites/portugieser.webp",
    alt: "The silver dial and blue strap of an IWC Portugieser Chronograph above a graduated chapter scale",
    url: "/portugieser/",
    previewLabel: "Explore the watch",
  },
  {
    slug: "astro",
    name: "Astro Ascendant",
    kind: "Interactive astrology atlas",
    tags: ["studio project", "3D", "maps"],
    line: "Where was the Sun rising when you were born? Follow the line across a world map, pick a city and see how the sky looked from there.",
    image: "/images/work/astro.webp",
    site: "/images/work/sites/astro.webp",
    alt: "Saturn and its rings against a star field on the Astro Ascendant homepage",
    url: "/astro/",
    previewLabel: "Try Astro Ascendant",
  },
  {
    slug: "momos",
    name: "Momo’s Liverpool",
    short: "Momo’s",
    kind: "Restaurant concept",
    tags: ["restaurant", "3D", "concept"],
    line: "A Nepalese kitchen above a Liverpool bar. Turn a dumpling in your hand, see what comes in each bowl and find the stairs on Lime Street.",
    image: "/images/work/momos.webp",
    site: "/images/work/sites/momos.webp",
    alt: "A pleated dumpling floating between fresh chillies and coriander above a red illustration of the Himalayas",
    url: "/momos/",
    previewLabel: "Explore the concept",
  },
  {
    slug: "offbeat",
    name: "Offbeat",
    kind: "Interactive instrument",
    tags: ["studio project", "3D", "web audio"],
    line: "A pocket drum machine you can play in a browser. Tap out a rhythm, dial in an acid bass line and save the loop as a WAV.",
    image: "/images/work/offbeat.webp",
    site: "/images/work/sites/offbeat.webp",
    alt: "Offbeat’s cream and orange drum machine with eight pads and a glowing tempo display",
    url: "/offbeat/",
  },
  { slug: "pensionable", name: "PensionAble", kind: "Product site", tags: ["saas", "fintech", "product"], line: "Modern pension scheme software: an AI calculation engine that turns deeds, notes and workbooks into a full auditable scheme guide in days, not months.", image: "/images/work/pensionable.webp", site: "/images/work/sites/pensionable.webp", alt: "PensionAble site: calcs solved with Diorama", url: "https://pensionable.ai/" },
  {
    slug: "ucl",
    name: "UCL",
    kind: "Crew and fleet app",
    tags: ["ios", "backend", "construction"],
    line: "Crews clock in and check their vans on a phone. The office can follow the fleet and export the week’s hours for payroll.",
    image: "/images/work/ucl.webp",
    site: "/images/work/sites/ucl-site-office.webp",
    alt: "Shifts, fleet & payroll. A laptop shows UCL’s back office beside a phone displaying the app on a construction site desk.",
    capture: {
      src: "/images/work/sites/ucl-back-office.webp",
      alt: "UCL back office showing crew hours, fleet checks and site activity with sample data",
    },
    url: "",
    previewLabel: "Private system · Sample data shown",
  },
  { slug: "spencer-lynch", name: "Spencer Lynch", kind: "Website", tags: ["entertainment", "personal brand", "scroll film"], line: "A cinematic site for a Liverpool magician, built around bold type, dark luxury and a scroll driven showreel.", image: "/images/work/spencer-lynch.webp", site: "/images/work/sites/spencer-lynch.webp", alt: "Spencer Lynch performing a card trick beneath the headline “How did he do that?”", url: "https://howdidhedothat.co.uk/" },
  { slug: "cm-taylor", name: "C. M. Taylor", kind: "Website", tags: ["author", "arts and culture", "editor"], line: "A site for the novelist, screenwriter and filmmaker Craig Taylor, built around his own footage and paintings, with book and film pages, an essays feed and a plain English editor so he runs it himself.", image: "/images/work/cm-taylor.webp", site: "/images/work/sites/cm-taylor.webp", alt: "C. M. Taylor’s homepage with his name over stone steps leading into a narrow passage through the ruins", url: "https://cmtaylorstory.com/" },
  { slug: "lemovals", archived: true, name: "Lemovals", kind: "Website", tags: ["removals", "landing page", "quote flow"], line: "A removals and man with a van service with an instant quote flow, clear pricing and a clean mobile first design.", image: "/images/work/lemovals.webp", site: "/images/work/sites/lemovals.webp", alt: "Lemovals site", url: "https://lemovals.co.uk/" },
  { slug: "d-farquharson", name: "D. Farquharson Contractors", kind: "Website", tags: ["construction", "landing page", "local"], line: "A professional site for a civil and groundworks contractor: services, past projects, expertise.", image: "", site: "/images/work/sites/d-farquharson.webp", alt: "D. Farquharson Contractors site", url: "https://dfarquharsoncontracts.co.uk/" },
  { slug: "brickin-awesome", name: "Brickin' Awesome", kind: "Website", tags: ["trades", "landing page", "north wales"], line: "A brickwork and pointing specialist serving Wrexham and North Wales, with fifteen years of repointing, repairs and new builds.", image: "", site: "/images/work/sites/brickin-awesome.webp", alt: "Brickin' Awesome site", url: "https://crvmpmaiaa.github.io/BrickingAwesome/" },
  { slug: "we-speak-to-robots", name: "We Speak to Robots", kind: "Website", tags: ["ai", "consultancy", "saas"], line: "An AI consultancy and auditing business, with tailored solutions to help businesses bring in emerging technology and get it working.", image: "", site: "/images/work/sites/we-speak-to-robots.webp", alt: "We Speak to Robots site", url: "https://wespeaktorobots.ai/" },
  { slug: "blue-shed", archived: true, name: "The Blue Shed Group", kind: "Website", tags: ["coaching", "personal development", "global"], line: "A global coaching platform helping ambitious professionals build self leadership, communication and purpose driven careers.", image: "", site: "/images/work/sites/blue-shed.webp", alt: "The Blue Shed Group site", url: "https://blueshedgroup.com/" },
  { slug: "waterloo-abc", archived: true, name: "Waterloo ABC", kind: "Website", tags: ["sport", "boxing club", "community"], line: "A grassroots boxing gym in Liverpool: affordable training for all ages, ladies fitness, children's classes and competition training.", image: "", site: "/images/work/sites/waterloo-abc.webp", alt: "Waterloo ABC site", url: "https://waterlooabc.co.uk/" },
  { slug: "jack-crump", name: "Jack Crump Photography", kind: "Portfolio site", tags: ["photography", "portfolio", "gallery"], line: "A photography portfolio with a clean, image first design and nothing in the way of the pictures.", image: "/images/work/jack-crump.webp", site: "/images/work/sites/jack-crump.webp", alt: "Jack Crump photography site", url: "https://jackcrump.com/", short: "Jack Crump" },
];

/** Archived stories remain available by their existing URLs. */
export const PORTFOLIO = ALL_PROJECTS.filter((project) => !project.archived);

/** the five on show inside the front page, in this order, all with a phone hero */
const FRONT = ["pensionable", "ucl", "spencer-lynch", "cm-taylor", "jack-crump"];
export const PROJECTS = FRONT.map((slug) => ALL_PROJECTS.find((p) => p.slug === slug)!);
export const WORK_MORE = { label: "See all work", href: "/work" };
