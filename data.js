/* ==========================================================
   SITE CONTENT: edit this file only to update the website.
   Lines marked TODO need your check.
   ========================================================== */
const SITE = {

  /* ---------- Basic info ---------- */
  profile: {
    name: "A. S. M. Junayet Hossain",
    shortName: "Junayet",
    role: "Lecturer, Electrical & Electronic Engineering",
    org: "East Delta University, Chattogram, Bangladesh",
    hook: "Power electronics researcher working on multipulse rectifiers and current-injection techniques for low-harmonic AC–DC conversion, from topology analysis to hardware prototypes.",
    status: "Open to PhD positions · Fall 2027",   // set to "" to hide the badge
    photo: "assets/profile/hero-portrait.webp",
    avatar: "assets/profile/avatar.webp",
    cv: "https://drive.google.com/file/d/19_L-HsYQCvfcGpfJP_JRwppc3tYHBmmx/view?usp=sharing",
    bio: "I am a Lecturer at East Delta University and a power electronics researcher. My work covers multipulse rectifier topologies for harmonic mitigation, the hardware to test them (gate drivers, grid synchronization, custom PCBs), and machine learning for converter design and fault diagnosis. I teach Power Electronics and Electronic Devices & Circuits, and I am preparing for graduate research in power electronics, EV drive systems and renewable energy integration."
  },

  /* ---------- Links (icon names from fontawesome.com) ---------- */
  links: [
    { label: "Email",        url: "mailto:asm.junayethossain@gmail.com", icon: "fa-solid fa-envelope" },
    { label: "EDU Email",    url: "mailto:junayet.h@eastdelta.edu.bd",   icon: "fa-solid fa-building-columns" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=en333McAAAAJ&hl=en", icon: "fa-brands fa-google-scholar" },
    { label: "ResearchGate", url: "https://www.researchgate.net/profile/A-S-M-Junayet-Hossain", icon: "fa-brands fa-researchgate" },
    { label: "ORCID",        url: "https://orcid.org/0009-0007-6810-9570", icon: "fa-brands fa-orcid" },
    { label: "LinkedIn",     url: "https://www.linkedin.com/in/junayet-hossain/", icon: "fa-brands fa-linkedin" },
    { label: "EDU Profile",  url: "https://www.eastdelta.edu.bd/faculty-members/school-of-science-engineering-technology#h.lxiraelrgn8p", icon: "fa-solid fa-id-badge" }
  ],

  /* ---------- "At a glance" numbers ---------- */
  glance: [
    { num: "2",    label: "Journal papers" },
    { num: "1",    label: "IEEE conference paper" },
    { num: "1",    label: "Manuscript under review" },
    { num: "3.64", label: "CGPA (3.84 last 100 cr.)" },
    { num: "7.0",  label: "IELTS Academic" }
  ],

  /* ---------- News (newest first) ---------- */
  news: [
    { date: "2026",     text: "60-pulse fault-tolerant rectifier manuscript under review at <em>Energy Reports</em>." },   // TODO: month
    { date: "Aug 2026", text: "Presented ML-assisted 30-pulse rectifier optimization at IEEE PEEIACON 2026, Dhaka." },
    { date: "2026",     text: "Pulse-tripling PAIC paper published in <em>Journal of Electronic Science and Technology</em>." }, // TODO: month
    { date: "Sep 2025", text: "Joined East Delta University as Lecturer." },
    { date: "2025",     text: "First-author paper published in <em>e-Prime</em> (Elsevier)." }  // TODO: month
  ],

  /* ---------- Research projects / publications ----------
     status: "published" | "presented" | "review" | "preparation"   */
    research: [
    {
      id: "fault",
      status: "preparation",
      title: "Diode Fault Diagnosis in a 24-Pulse Rectifier with Deep Learning",
      venue: "Manuscript in preparation",
      authors: "<b>A. S. M. J. Hossain</b> et al.",
      metric: "79% on hardware",
      summary: "Four deep-learning classifiers identify diode open-circuit and phase faults in a passive 24-pulse rectifier. All reach 100% on unseen simulation setups; the best (Inception-ResNet) correctly classifies 79% of measured hardware cycles.",
      problem: "Diode open-circuit faults distort the DC output and raise THD, and existing diagnosis methods do not carry over well to high-pulse rectifiers.",
      approach: "A passive 24-pulse rig with a switch on each diode for fault injection; DC output captured cycle by cycle using a zero-crossing detector as the phase reference. CNN, CNN-BiLSTM, Inception-ResNet and a domain-adversarial network (DANN) were trained on simulation data plus a small set of hardware cycles and tested on held-out simulation setups and measured hardware data.",
      results: [ ["100%", "Unseen simulation setups"], ["79%", "Hardware, 15 classes"], ["19", "Fault classes"], ["4", "Models compared"] ],
      images: [
        { src: "assets/research/fault-model-comparison.webp", caption: "Accuracy on measured hardware data for the four models" },
        { src: "assets/research/fault-cm-hardware.webp",      caption: "Inception-ResNet confusion matrix on hardware data" },
        { src: "assets/hardware/scope-fault-sync.webp",        caption: "Measured DC output with a diode fault and the phase-sync signal" }
      ],
      doi: ""
    },
    {
      id: "sixty",
      status: "review",
      title: "Fault-Tolerant 60-Pulse Rectifier Using Hybrid Pulse-Quintupling Current Injection",
      venue: "Under review, Energy Reports",
      authors: "<b>A. S. M. J. Hossain</b> et al.",   // TODO: full author list
      metric: "Under review",
      summary: "A 12-pulse bridge rectifier with a multi-tapped interphase reactor and hybrid injection circuits reaches 60-pulse operation, and falls back to passive 36-pulse operation if an active switch fails.",
      problem: "Active injection circuits reach high pulse numbers, but a single switch failure can collapse performance.",
      approach: "Hybrid pulse-quintupling current injection with a passive fallback mode. A bench prototype was built in-house: control circuit, IGBT gate drivers and grid-synchronized microcontroller.",
      results: [ ["60", "Pulse number"], ["36", "Pulse after switch failure"] ],
      images: [ { src: "assets/hardware/rig-60pulse-overview.webp", caption: "Bench prototype" } ],
      doi: ""
    },
    {
      id: "peeiacon",
      status: "presented",
      title: "ML-Assisted Position Parameter Optimization of a 30-Pulse Rectifier",
      venue: "IEEE PEEIACON 2026, Dhaka, Bangladesh, Aug. 2026",
      authors: "M. U. Mahedi, <b>A. S. M. J. Hossain</b>, M. A. Malek, M. A. G. Khan",
      metric: "IEEE 2026",
      summary: "A neural surrogate model replaces repeated Simulink runs when optimizing the winding position parameters of a Delta/Fork transformer-based 30-pulse star rectifier.",
      problem: "Performance is sensitive to winding position parameters, and optimizing by repeated simulation is slow.",
      approach: "A neural network trained on Simulink data predicts THD from the position parameters and is used inside the optimization loop.",
      results: [],
      images: [],   // TODO: surrogate vs simulation plot
      doi: ""       // TODO: add when on IEEE Xplore
    },
    {
      id: "jest",
      status: "published",
      title: "Passive Auxiliary Injection Circuits for Pulse Tripling",
      venue: "Journal of Electronic Science and Technology, 2026, Art. no. 100360",
      authors: "M. A. Malek, <b>A. S. M. J. Hossain</b>",
      metric: "1.90% THD",
      summary: "A family of passive auxiliary injection circuits that triple the pulse number of three parallel-connected rectifiers, giving 9-, 18- and 54-pulse operation.",
      problem: "High-current applications need very low harmonic distortion, but multipulse solutions usually rely on complex phase-shifting transformers.",
      approach: "New PAICs for three parallel-connected rectifiers, each stage tripling the pulse number, without phase-shifting transformers.",
      results: [ ["1.90%", "THD at 54-pulse"], ["9/18/54", "Pulse configurations"], ["×3", "Pulse multiplication"] ],
      images: [],   // TODO: add 9/18/54-pulse current or FFT figure
      doi: "10.1016/j.jnlest.2026.100360"
    },
    {
      id: "eprime",
      status: "published",
      title: "24-Pulse Star Rectifier with Auxiliary Injection Circuits",
      venue: "e-Prime – Advances in Electrical Engineering, Electronics and Energy, vol. 13, 2025",
      authors: "<b>A. S. M. J. Hossain</b>, M. A. Malek, M. A. G. Khan",
      metric: "7.711% THD",
      summary: "Raises a 6-pulse star rectifier to 24-pulse operation using three auxiliary injection circuits and a tapped interphase reactor, with only two IGBTs.",
      problem: "6-pulse rectifiers draw input current with THD above 30%, violating IEEE 519. Phase-shifting transformer solutions are bulky and costly.",
      approach: "Three auxiliary injection circuits on an integrated tapped interphase reactor (ITIPR), with two IGBTs gated from a PLL-based control block. Tap ratios α and β were optimized for minimum THD.",
      results: [ ["7.711%", "Input current THD"], ["6 → 24", "Pulse number"], ["2", "IGBTs only"], ["α 1.597, β 0.228", "Optimal tap ratios"] ],
      images: [
        { src: "assets/research/eprime-circuit.webp",     caption: "Proposed 24-pulse star rectifier with ITIPR" },
        { src: "assets/research/eprime-thd-surface.webp", caption: "Input current THD vs tap ratios α, β (minimum 7.711%)" }
      ],
      doi: "10.1016/j.prime.2025.101086"
    }
  ],

  /* ---------- Hardware lab ---------- */
  hardware: [
    {
      title: "60-Pulse Rectifier Prototype",
      tag: "Active injection",
      img: "assets/hardware/rig-60pulse-overview.webp",
      text: "12-pulse bridge rectifier with multi-tapped interphase reactor and hybrid injection circuits. Custom IGBT gate drivers and grid-synchronized microcontroller control.",
      specs: [ ["Base", "12-pulse bridge"], ["Transformer", "Δ/Y/Y multi-tap"], ["Control", "Microcontroller + zero-cross sync"], ["Load", "Wire-wound R bank"] ]
    },
    {
      title: "24-Pulse Fault Diagnosis Rig",
      tag: "Passive",
      img: "assets/hardware/rig-24pulse-closeup.webp",
      text: "Fully passive 24-pulse rectifier. Each diode has its own switch, so open-circuit faults can be injected one at a time while the DC output is recorded.",
      specs: [ ["Fault injection", "Switch per diode"], ["Capture", "Cycle-synchronized"], ["Best model", "Inception-ResNet"] ]
    },
    {
      title: "Phase Synchronization PCB",
      tag: "Custom PCB",
      img: "assets/hardware/phase-sync-pcb.webp",
      text: "Hand-etched zero-cross detector giving a 5 V square wave locked to the mains. Used as the cycle reference for gating and data capture.",
      specs: [ ["Supply", "LM2596S-ADJ, 5 V"], ["Detector", "Op-amp comparator"], ["Verified", "50 Hz on Tektronix"] ]
    }
  ],

  /* ---------- Experience ---------- */
  experience: [
    { role: "Lecturer", org: "East Delta University", place: "Chattogram", date: "Sep 2025 – Present", current: true,
      text: "Teach Electronic Devices & Circuits, Power Electronics, Electrical Machines, IC Fabrication & Nanotechnology; run the matching labs; supervise undergraduate projects." },
    { role: "Adjunct Lecturer", org: "University of Creative Technology Chittagong", place: "Chattogram", date: "Jun 2025 – Dec 2025", text: "" },
    { role: "Industrial Trainee", org: "Bheramara 410 MW CCPP, North-West Power Generation Co.", place: "Bangladesh", date: "Apr 2023 – May 2023",
      text: "Power plant operation, maintenance and safety practice." }
  ],

  education: [
    { degree: "B.Sc. in Electrical & Electronic Engineering", org: "Rajshahi University of Engineering & Technology (RUET)", date: "2019 – 2024",
      text: "CGPA 3.64/4.00 (3.84 in the last 100 credits). Thesis: 24-pulse star rectifier using auxiliary injection circuits for harmonic mitigation." }
  ],

  /* ---------- Honors ---------- */
  honors: [
    { year: "2019–22", title: "University Technical Scholarship", text: "RUET, all four years" },
    { year: "2018",    title: "Bangladesh Physics Olympiad: Regional Champion", text: "Advanced to the national round" },
    { year: "2016–20", title: "Army Welfare Merit Scholarship", text: "Awarded 2016, 2018, 2020" },
    { year: "2018",    title: "HSC: GPA 5.00, 3rd in district", text: "Finalist, National Science Olympiad" }
  ],
  honorPhoto: { src: "assets/profile/award-eee-night-2024.webp", caption: "Royal EEE Night 2024, RUET" },   // TODO: name the award

  skills: {
    "Simulation": ["MATLAB / Simulink", "Proteus"],
    "Programming": ["Python", "C / C++", "Arduino / ESP32"],
    "Machine learning": ["TensorFlow / Keras", "CNN", "Inception", "Classical ML"],
    "Hardware": ["PCB design & etching", "IGBT gate drivers", "Grid synchronization"],
    "Writing": ["LaTeX", "Technical writing"]
  },

  contact: {
    address: "East Delta University, East Nasirabad, Khulshi, Chattogram-4209, Bangladesh",
    phone: "",   // left empty on purpose: a public phone number attracts spam. Add it here if you want it shown.
    updated: "Dec 2026"
  }
};
