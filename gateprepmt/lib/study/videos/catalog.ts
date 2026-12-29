import type {
  VideoCourse,
  VideoCourseMeta,
  VideoDomainId,
} from "@/lib/study/videos/types";

export const VIDEO_DOMAINS: Array<{ id: VideoDomainId | "all"; label: string }> = [
  { id: "all", label: "All Subjects" },
  { id: "physical-metallurgy", label: "Physical Metallurgy" },
  { id: "phase-transformations", label: "Phase Transformations" },
  { id: "thermodynamics", label: "Thermodynamics" },
  { id: "transport-phenomena", label: "Transport Phenomena" },
  { id: "extractive-metallurgy", label: "Extractive & Steelmaking" },
  { id: "mechanical-manufacturing", label: "Mechanical & Manufacturing" },
];

export const VIDEO_COURSE_CATALOG: VideoCourseMeta[] = [
  {
    "slug": "principles-of-physical-metallurgy",
    "domainId": "physical-metallurgy",
    "domainLabel": "Physical Metallurgy",
    "subjectKey": "Physical Metallurgy",
    "title": "Principles of Physical Metallurgy",
    "instructor": "Prof. R. N. Ghosh",
    "institute": "IIT Kharagpur",
    "channel": "NPTEL (nptelhrd)",
    "playlistId": "PLbMVogVj5nJSkVfiNz6f9HeghkYD5u3c0",
    "overview": "Foundational physical metallurgy sequence from atomic bonding, XRD, crystal defects, and Fickian diffusion to Fe–C diagrams, precipitation, and steel heat treatment.",
    "lectureCount": 42,
    "totalDurationLabel": "39h 23m"
  },
  {
    "slug": "intro-materials-science",
    "domainId": "physical-metallurgy",
    "domainLabel": "Physical Metallurgy",
    "subjectKey": "Physical Metallurgy",
    "title": "Introduction to Materials Science & Engineering",
    "instructor": "Prof. Rajesh Prasad",
    "institute": "IIT Delhi",
    "channel": "NPTEL (MLL100)",
    "playlistId": "PLyAZSyX8Qy5Am_2StOOQ5vCUE3VIcAenE",
    "overview": "147 focused modular lessons covering crystallography, symmetry, Miller indices, XRD, defects, phase rule, Fe–C microstructures, diffusion, TTT/hardenability, creep, fracture, and fatigue.",
    "lectureCount": 147,
    "totalDurationLabel": "38h 35m"
  },
  {
    "slug": "environmental-degradation-corrosion",
    "domainId": "physical-metallurgy",
    "domainLabel": "Physical Metallurgy",
    "subjectKey": "Physical Metallurgy",
    "title": "Environmental Degradation & Corrosion of Materials",
    "instructor": "Prof. Kallol Mondal",
    "institute": "IIT Kanpur",
    "channel": "NPTEL (nptelhrd)",
    "playlistId": "PLbMVogVj5nJRb1Hukxce_fNcQ5D74Pn91",
    "overview": "Electrochemistry of corrosion, Pourbaix diagrams, Tafel kinetics, mixed potential theory & passivity, forms of localized corrosion (pitting, IGC, SCC), protection, and high-T oxidation.",
    "lectureCount": 41,
    "totalDurationLabel": "36h 59m"
  },
  {
    "slug": "solidification-processing",
    "domainId": "phase-transformations",
    "domainLabel": "Phase Transformations",
    "subjectKey": "Physical Metallurgy",
    "title": "Introduction to Solidification Processing",
    "instructor": "Prof. Swarup Bag",
    "institute": "IIT Guwahati",
    "channel": "NPTEL IIT Guwahati",
    "playlistId": "PLwdnzlV3ogoUqSa4Z3MAZDYucOLqTbWjl",
    "overview": "Phase equilibria and solution thermodynamics, homogeneous & heterogeneous nucleation, pure-metal and alloy growth, constitutional supercooling, segregation, casting/weld solidification, and zone melting.",
    "lectureCount": 24,
    "totalDurationLabel": "20h 39m"
  },
  {
    "slug": "phase-transformations",
    "domainId": "phase-transformations",
    "domainLabel": "Phase Transformations",
    "subjectKey": "Physical Metallurgy",
    "title": "Phase Transformation in Materials",
    "instructor": "Prof. Krishanu Biswas",
    "institute": "IIT Kanpur",
    "channel": "NPTEL",
    "playlistId": "PLuAEBQtmSTb4LD_9ynFYE3a1gKJQIOing",
    "overview": "Complete 50-lecture IIT Kanpur sequence aligned with Porter & Easterling: thermodynamics of G–X curves, diffusion, interfaces, solidification, precipitation, spinodal decomposition, pearlite, bainite, and martensite.",
    "lectureCount": 50,
    "totalDurationLabel": "21h 37m"
  },
  {
    "slug": "thermodynamics-and-kinetics",
    "domainId": "thermodynamics",
    "domainLabel": "Thermodynamics",
    "subjectKey": "Thermodynamics & Rate Processes",
    "title": "Thermodynamics & Kinetics of Materials",
    "instructor": "Prof. Saswata Bhattacharya",
    "institute": "IIT Hyderabad / IIT Madras NOC",
    "channel": "NPTEL-NOC IITM",
    "playlistId": "PLyqSpQzTE6M8nY1Ld6-0sZvSe4khG2-Ss",
    "overview": "First, Second & Third Laws, Maxwell relations, statistical entropy, unary phase equilibria & Clausius–Clapeyron, ideal/regular/quasichemical solution models, G–X binary phase diagrams, and reacting systems.",
    "lectureCount": 39,
    "totalDurationLabel": "37h 38m"
  },
  {
    "slug": "advanced-metallurgical-thermodynamics",
    "domainId": "thermodynamics",
    "domainLabel": "Thermodynamics",
    "subjectKey": "Thermodynamics & Rate Processes",
    "title": "Advanced Metallurgical Thermodynamics",
    "instructor": "Prof. B. S. Murty",
    "institute": "IIT Madras",
    "channel": "NPTEL (nptelhrd)",
    "playlistId": "PLbMVogVj5nJS_jlBSbduzYmy6YX_K4KyM",
    "overview": "Bridges solution thermodynamics to phase diagrams and transformations: chemical potential tangents, T0 partitionless solidification, Kauzmann paradox, nucleation, coarsening, spinodal, eutectoid, bainite, and CALPHAD concepts.",
    "lectureCount": 31,
    "totalDurationLabel": "25h 43m"
  },
  {
    "slug": "transport-phenomena",
    "domainId": "transport-phenomena",
    "domainLabel": "Transport Phenomena",
    "subjectKey": "Thermodynamics & Rate Processes",
    "title": "Transport Phenomena in Materials",
    "instructor": "Prof. Gandham Phanikumar",
    "institute": "IIT Madras",
    "channel": "NPTEL / Swayam Prabha Ch-35",
    "playlistId": "PLhWyf911na-UB0DcRNroyLCGPgAs5rhjL",
    "overview": "End-to-end 32-lecture treatment of Momentum, Heat & Mass Transfer for metallurgists: index/tensor notation, Navier–Stokes & pipe/sphere flows, steady & transient conduction, convection, solute segregation, and transport analogies.",
    "lectureCount": 32,
    "totalDurationLabel": "20h 47m"
  },
  {
    "slug": "non-ferrous-extractive-metallurgy",
    "domainId": "extractive-metallurgy",
    "domainLabel": "Extractive & Steelmaking",
    "subjectKey": "Extractive Metallurgy",
    "title": "Non-ferrous Extractive Metallurgy",
    "instructor": "Prof. H. S. Ray",
    "institute": "IIT Kharagpur",
    "channel": "NPTEL (nptelhrd)",
    "playlistId": "PLC3F0FC4543ADAC48",
    "overview": "Classical H.S. Ray progression across mineral beneficiation, pyrometallurgy, hydrometallurgy, electrometallurgy, chemical/physical refining, and industrial extraction of Al, Mg, Cu, Pb, Zn, Sn, Ti, and nuclear metals.",
    "lectureCount": 43,
    "totalDurationLabel": "38h 54m"
  },
  {
    "slug": "ironmaking-and-blast-furnace",
    "domainId": "extractive-metallurgy",
    "domainLabel": "Extractive & Steelmaking",
    "subjectKey": "Extractive Metallurgy",
    "title": "Ironmaking & Blast Furnace Engineering",
    "instructor": "Prof. Gour Gopal Roy",
    "institute": "IIT Kharagpur",
    "channel": "NPTEL",
    "playlistId": "PLTxFmFnMIjxbvTMPcYM6enDAAek9-gmfw",
    "overview": "Blast furnace thermodynamics, heat and mass balances, RIST operating diagram & wustite reserve zone, gas–solid reduction kinetics, BF aerodynamics & flooding, coke rate optimization, and sintering/pelletization/coking.",
    "lectureCount": 21,
    "totalDurationLabel": "11h 48m"
  },
  {
    "slug": "steel-making",
    "domainId": "extractive-metallurgy",
    "domainLabel": "Extractive & Steelmaking",
    "subjectKey": "Extractive Metallurgy",
    "title": "Steel Making (BOF, EAF, Secondary Refining & Casting)",
    "instructor": "Prof. Dipak Mazumdar & Prof. S. C. Koria",
    "institute": "IIT Kanpur",
    "channel": "NPTEL (nptelhrd)",
    "playlistId": "PL9A090CB69EA83224",
    "overview": "Comprehensive 42-lecture steelmaking course covering physical chemistry & slag-metal equilibria, BOF/LD dynamics, Electric Arc Furnace operations, deoxidation, ladle/vacuum refining, and continuous casting.",
    "lectureCount": 42,
    "totalDurationLabel": "38h 57m"
  },
  {
    "slug": "mechanical-behavior-part-1",
    "domainId": "mechanical-manufacturing",
    "domainLabel": "Mechanical & Manufacturing",
    "subjectKey": "Mechanical Metallurgy",
    "title": "Mechanical Behaviour of Materials (Part I: Dislocations & Strengthening)",
    "instructor": "Prof. Sudhanshu Shekhar Singh",
    "institute": "IIT Kanpur",
    "channel": "NPTEL",
    "playlistId": "PL-g1KbXtGBBvF3G4lQuY0zSGBFHh4-5kF",
    "overview": "Stress tensors, Mohr's circle, Tresca & von Mises criteria, dislocation theory (glide, climb, cross-slip, CRSS, image forces), precipitation/solid-solution/Hall–Petch/strain hardening, hardness & impact testing.",
    "lectureCount": 45,
    "totalDurationLabel": "29h 58m"
  },
  {
    "slug": "mechanical-behavior-part-2",
    "domainId": "mechanical-manufacturing",
    "domainLabel": "Mechanical & Manufacturing",
    "subjectKey": "Mechanical Metallurgy",
    "title": "Mechanical Behavior of Materials (Part II: Fracture, Fatigue & Creep)",
    "instructor": "IIT Kanpur Faculty",
    "institute": "IIT Kanpur",
    "channel": "IIT KANPUR-NPTEL",
    "playlistId": "PLFW6lRTa1g839AitdYYT3RSYBNFyPCP0n",
    "overview": "Theoretical strength, Inglis & Griffith criteria, crack-tip stress fields & plastic zone size, fracture toughness (KIC), ductile dimple vs cleavage fracture, S–N & Paris fatigue laws, and creep mechanisms.",
    "lectureCount": 27,
    "totalDurationLabel": "21h 58m"
  },
  {
    "slug": "metal-forming-technology",
    "domainId": "mechanical-manufacturing",
    "domainLabel": "Mechanical & Manufacturing",
    "subjectKey": "Manufacturing Processes",
    "title": "Principles of Metal Forming Technology",
    "instructor": "Prof. Pradeep Kumar Jha",
    "institute": "IIT Roorkee",
    "channel": "NPTEL IIT Roorkee",
    "playlistId": "PLLy_2iUCG87AMeXL_nGl5_6-L-hD8IK6i",
    "overview": "Ordered sequentially from flow stress and yield criteria through hot/cold working, forging slab analysis, rolling load mechanics, extrusion, rod/wire drawing, sheet forming, and powder metallurgy forming.",
    "lectureCount": 41,
    "totalDurationLabel": "21h 16m"
  },
  {
    "slug": "casting-technology",
    "domainId": "mechanical-manufacturing",
    "domainLabel": "Mechanical & Manufacturing",
    "subjectKey": "Manufacturing Processes",
    "title": "Principles of Casting Technology",
    "instructor": "Prof. Pradeep Kumar Jha",
    "institute": "IIT Roorkee",
    "channel": "NPTEL",
    "playlistId": "PLSGws_74K01__iWAP4lwiDf7jQVCndMi2",
    "overview": "Solidification mechanics, pattern allowances, moulding & core sand testing, gating design & aspiration control, Chvorinov/modulus riser design, special casting, ferrous/non-ferrous melting, and defects.",
    "lectureCount": 40,
    "totalDurationLabel": "20h 46m"
  },
  {
    "slug": "welding-processes",
    "domainId": "mechanical-manufacturing",
    "domainLabel": "Mechanical & Manufacturing",
    "subjectKey": "Manufacturing Processes",
    "title": "Welding Processes & Arc Physics",
    "instructor": "Prof. Murugaiyan Amirthalingam",
    "institute": "IIT Madras",
    "channel": "NPTEL-NOC IITM",
    "playlistId": "PLyqSpQzTE6M-KwjFQByBvRx464XpCgOEC",
    "overview": "Arc physics & ionization, shielding gases & power sources, GTAW/GMAW/SMAW/FCAW/SAW, metal droplet transfer modes, resistance spot welding, laser & electron-beam welding, and solid-state / FSW joining.",
    "lectureCount": 59,
    "totalDurationLabel": "25h 6m"
  }
];

export const VIDEO_TOTAL_LECTURES = VIDEO_COURSE_CATALOG.reduce(
  (sum, c) => sum + c.lectureCount,
  0
);

export function getVideoCourseMetaBySlug(
  slug: string
): VideoCourseMeta | undefined {
  return VIDEO_COURSE_CATALOG.find((c) => c.slug === slug);
}

const COURSE_LOADERS: Record<string, () => Promise<VideoCourse>> = {
  "principles-of-physical-metallurgy": () => import("@/lib/study/videos/courses/principles-of-physical-metallurgy").then((m) => m.COURSE),
  "intro-materials-science": () => import("@/lib/study/videos/courses/intro-materials-science").then((m) => m.COURSE),
  "environmental-degradation-corrosion": () => import("@/lib/study/videos/courses/environmental-degradation-corrosion").then((m) => m.COURSE),
  "solidification-processing": () => import("@/lib/study/videos/courses/solidification-processing").then((m) => m.COURSE),
  "phase-transformations": () => import("@/lib/study/videos/courses/phase-transformations").then((m) => m.COURSE),
  "thermodynamics-and-kinetics": () => import("@/lib/study/videos/courses/thermodynamics-and-kinetics").then((m) => m.COURSE),
  "advanced-metallurgical-thermodynamics": () => import("@/lib/study/videos/courses/advanced-metallurgical-thermodynamics").then((m) => m.COURSE),
  "transport-phenomena": () => import("@/lib/study/videos/courses/transport-phenomena").then((m) => m.COURSE),
  "non-ferrous-extractive-metallurgy": () => import("@/lib/study/videos/courses/non-ferrous-extractive-metallurgy").then((m) => m.COURSE),
  "ironmaking-and-blast-furnace": () => import("@/lib/study/videos/courses/ironmaking-and-blast-furnace").then((m) => m.COURSE),
  "steel-making": () => import("@/lib/study/videos/courses/steel-making").then((m) => m.COURSE),
  "mechanical-behavior-part-1": () => import("@/lib/study/videos/courses/mechanical-behavior-part-1").then((m) => m.COURSE),
  "mechanical-behavior-part-2": () => import("@/lib/study/videos/courses/mechanical-behavior-part-2").then((m) => m.COURSE),
  "metal-forming-technology": () => import("@/lib/study/videos/courses/metal-forming-technology").then((m) => m.COURSE),
  "casting-technology": () => import("@/lib/study/videos/courses/casting-technology").then((m) => m.COURSE),
  "welding-processes": () => import("@/lib/study/videos/courses/welding-processes").then((m) => m.COURSE),
};

export async function loadVideoCourse(slug: string): Promise<VideoCourse | null> {
  const loader = COURSE_LOADERS[slug];
  if (!loader) return null;
  try {
    return await loader();
  } catch {
    return null;
  }
}
