// All site content lives here. Edit this file to update text, add photos, or reorder projects.
//
// Photos: drop files into images/<project-slug>/ and set `cover` and `gallery` below, e.g.
//   cover: "images/compressed-air-car/cover.jpg",
//   gallery: [{ src: "images/compressed-air-car/turbine.jpg", caption: "3D-printed crossflow turbine" }],
// Until a cover is set, the project card shows a placeholder with its headline number.

const PROFILE = {
  name: "Ryan Lee",
  headline: "Mechanical engineer focused on drivetrains, robotics and hands-on hardware",
  intro: [
    "Mechanical Engineering student at Imperial College London, leading engineering teams on planetary rovers, Formula Student and an industry client project.",
    "U.S. citizen based in London."
  ],
  email: "ryan.lee122@imperial.ac.uk",
  linkedin: "https://www.linkedin.com/in/rydhlee",
  location: "London, UK",
  citizenship: "U.S. citizen",
  languages: ["English (native)", "Korean (native)", "Chinese (intermediate)"]
};

const EDUCATION = [
  {
    school: "Imperial College London",
    degree: "Mechanical Engineering",
    dates: "",
    coursework: ["Design, Make & Test Project", "Machine Dynamics & Vibrations", "Mechatronics", "Fluid Mechanics", "Thermodynamics", "Embedded C for Microcontrollers", "Professional Engineering Skills", "Machine Learning: Theory & Applications"]
  }
];

const EXPERIENCE = [
  {
    org: "Republic of Korea Army",
    role: "Squad Leader, Artillery Survey Section",
    dates: "Oct 2024 – Apr 2026",
    bullets: [
      "Led a six-person survey section, using automated and manual survey equipment to compute firing data and prepare data sheets.",
      "Reconnoitered survey areas, then selected and marked survey control points and observation posts.",
      "Computed orienting angles, coordinates and elevations for artillery positions.",
      "Operated and maintained electronic meteorological equipment."
    ]
  },
  {
    org: "Qraft Technologies",
    role: "Summer Research Intern",
    dates: "Jul 2024 – Aug 2024",
    bullets: [
      "Calculated indices and model portfolios and rebalanced them systematically as markets moved, for domestic and international clients.",
      "Investigated signals and asset-allocation and weighting algorithms for quantitative products (EMPs, QIS and ETFs).",
      "Backtested strategies on historical data to validate performance and risk; verified output-data integrity and troubleshot the rebalancing process.",
      "Wrote methodology documents and performance analysis reports for external clients."
    ]
  }
];

const LEADERSHIP = [
  { org: "Formula Student Gearbox Casing (Design, Make & Test)", role: "Structural Lead", dates: "Oct 2026 – Present", slug: "fs-gearbox-casing" },
  { org: "Blue Neptune (start-up client project)", role: "Project Lead, team of 8", dates: "Oct 2026 – Present", slug: "blue-neptune-dip-coater" },
  { org: "UKSEDS Olympus Rover Trials (ICSS × IPRL)", role: "Mobility Lead, Advanced Stream", dates: "Oct 2026 – Present", slug: "olympus-rover" },
  { org: "Imperial Formula Racing", role: "Manufacturing Engineer", dates: "Oct 2026 – Present", slug: "ifr-manufacturing" },
  { org: "Imperial Planetary Robotics Lab", role: "Drive Subsystem Engineer", dates: "Oct 2026 – Present", slug: "rover-drivetrain" }
];

const SKILLS = [
  { group: "CAD & drawings", items: ["SolidWorks (complex assemblies, drawings, API scripting)", "Onshape", "BS 8888 engineering drawings", "Tolerancing & fits (h6, f7/H8, ISO 2768-mK)"] },
  { group: "Analysis", items: ["Drivetrain & motor sizing (torque–speed modeling)", "Terramechanics (Bekker–Wong)", "Shaft, gear & bearing sizing (L10 life)", "Bolted joints & drop-test hand calculations", "Beam theory, fatigue & fracture", "Compressible flow & nozzle design", "Numerical methods (FTCS, Crank–Nicolson)"] },
  { group: "Manufacturing", items: ["Manual lathe & mill (15 µm tolerance bands)", "CNC machining", "Welding & fabrication", "Laser & water-jet cutting", "3D printing (FDM, metal AM design)", "Process planning & workholding", "Metrology: micrometers, pin gauges, dial indicator"] },
  { group: "Software", items: ["Python (NumPy, Matplotlib)", "Excel (traceable engineering calculators)"] },
  { group: "Process", items: ["Requirements tracing & verification", "Design risk registers", "Weighted trade studies", "Design reviews & presentations", "Test planning (ISO 6892-1, proof tests)", "Product design specifications", "Gantt, WBS & critical path"] }
];

const PROJECTS = [
  {
    slug: "fs-gearbox-casing",
    title: "Formula Student Gearbox Casing",
    dates: "Oct 2026 – Present",
    role: "Structural Lead",
    cover: "images/fs-gearbox-casing/prototype-photo.jpg",
    gallery: [],
    galleries: [
      { title: "Casing in the car", items: [
        { src: "images/fs-gearbox-casing/rear-assembly-render.jpg", caption: "Topology-optimized casing (yellow) in the rear of the car, between the driveshafts and suspension", wide: true },
        { src: "images/fs-gearbox-casing/rear-assembly.jpg", caption: "Rear assembly: engine, casing, driveshafts, wheels and suspension in the frame", wide: true }
      ]},
      { title: "Topology optimization", items: [
        { src: "images/fs-gearbox-casing/topo-ansys.jpg", caption: "Ansys structural optimization: topology density result at iteration 20", wide: true },
        { src: "images/fs-gearbox-casing/topo-on-engine.jpg", caption: "Optimized structure around the output shaft, with the suspension and pickup points" },
        { src: "images/fs-gearbox-casing/topo-frame-wireframe.jpg", caption: "Early optimized structure on the engine, with suspension geometry" },
        { src: "images/fs-gearbox-casing/topo-top-view.jpg", caption: "Top view: optimized structure and output-shaft design space on the engine" },
        { src: "images/fs-gearbox-casing/concept-organic-iso.jpg", caption: "Optimized casing concept on the Yamaha YZ450F engine model" },
        { src: "images/fs-gearbox-casing/topo-render-front.jpg", caption: "Render of the casing, with its suspension pickups, around the output shaft" },
        { src: "images/fs-gearbox-casing/topo-render-rear.jpg", caption: "Render from the gear-cover side" }
      ]},
      { title: "Lubrication CFD", items: [
        { src: "images/fs-gearbox-casing/cfd-timelapse.webp", caption: "2D CFD: oil volume fraction from 2 to 58 ms as the gears spin up, idler high vs. idler low", wide: true },
        { src: "images/fs-gearbox-casing/cfd-58ms.jpg", caption: "Oil distribution at 58 ms for both idler layouts", wide: true }
      ]},
      { title: "Gear cover & prototype", items: [
        { src: "images/fs-gearbox-casing/casing-with-gears.png", caption: "Gear cover with the three gears in place" },
        { src: "images/fs-gearbox-casing/casing-cover-cad.jpg", caption: "Gear cover CAD with its bolt flange" },
        { src: "images/fs-gearbox-casing/casing-print-model.jpg", caption: "Prototype CAD: cover and gears with bolt bosses, ready to print", wide: true },
        { src: "images/fs-gearbox-casing/prototype-test.mp4", caption: "Prototype test: a cordless drill drives the input shaft to spin the gear train inside the printed cover", wide: true }
      ]}
    ],
    placeholder: { value: "2.0 kg", label: "printed AlSi10Mg casing" },
    overview: "A Design, Make & Test project: our 4-person subassembly team is one of four teams in a supergroup designing a final-drive gearbox for Imperial's 2028 Formula Student car, which runs a Yamaha YZ450F engine, on a £1,250 budget. The casing sits at the center of the system, holding the countershaft, idler, output shaft and their bearings, so every interface runs through it. As Structural Lead, I define the loads the casing must carry, check the bearings, joints and lubrication against them, and plan how the printed casing will be validated.",
    stats: [
      { value: "479 / 1,318 N·m", label: "Countershaft and output torque limits, from the engine torque chain" },
      { value: "11.5 vs 33.1 kN", label: "Idler bearing load with the idler below vs. above the meshes: about a third" },
      { value: "2.0 kg", label: "Printed, topology-optimized AlSi10Mg casing, ~3.4 kg lighter than the IFR02 parts it replaces" },
      { value: "≈ 49 µm", label: "Bearing-seat interference lost at 110 °C on the 60 mm seat, sizing a direct fit with no liners" }
    ],
    sections: [
      { title: "My work: loads & structure", items: [
        "Derived the casing design loads from the engine torque chain (479 / 1,318 N·m countershaft and output limits) in a fully traceable Excel calculator with 44 derived checks, and re-derived every value when the final drive changed from 2.58 to 2.75.",
        "Showed with a free-body analysis that a low idler's mesh forces partly cancel, cutting the idler bearing load to about a third (11.5 vs 33.1 kN). This became a deciding criterion in the layout choice.",
        "Built a parametric Excel calculator for gear-mesh forces, bearing L10 life, the bolted joint, the idler stud and oil temperature against IFR safety factors, with every input sourced or flagged as assumed.",
        "Set up the casing's bolted-joint check from a free-body diagram of the casing reaction torque (419 N·m operating), against the IFR fastener factor of 1.2.",
        "Estimated the printed, topology-optimized AlSi10Mg casing at 2.0 kg: within the ≤ 2 kg target and about 3.4 kg lighter than the 5.46 kg of IFR02 parts it replaces.",
        "Quantified the loss of bearing-seat interference in a printed-aluminum casing at 110 °C (≈ 49 µm on the 60 mm seat), used to size a direct interference fit for the bearings without liners.",
        "Converted vehicle load cases (up to 1.6 g braking) into oil-surface angles of 49–58°, used to size the oil fill and set the tilt angles of the leak test."
      ]},
      { title: "Validation & testing", items: [
        "Drafted the casing's four-test validation plan. The two adopted tests are a lubrication test and ISO 6892-1 Instron tensile tests on printed AlSi10Mg coupons in three build directions.",
        "Drafted a static torque proof test at 1,581 N·m with a µm-level bearing-seat misalignment method, and proposed a 114 N·m torque-wrench loading scheme at the crank bolt in place of a 59 kg dead weight."
      ]},
      { title: "Design review & team decisions", items: [
        "Presented the casing's construction decision at the Concept Design Review (20% of the module), which the supervisor called the best DMT presentation to date, answering panel questions with 15 figures I drew.",
        "Compiled the team's Concept Design Review deck (5 main slides, an indexed appendix, timed presenter and answer scripts) and set up the subassembly's project tracker (96 actions, 15 risks) from six sets of meeting minutes.",
        "Built the KPI calculator for the team's weighted-sum decision model. It reproduces the selected design's 6.5 / 10 against 5.4 and 6.2 for the alternatives, and shows it stays ahead even at 250 W of churning.",
        "Reviewed the team's 102-slide design-review appendix and flagged that the low idler's bearing-load advantage holds only in drive, and that the idler choice flips if churning exceeds 164 W, against 2D CFD estimates of 161–572 W.",
        "Cross-checked the supergroup's proposed gear coordinates against the agreed ratio and module, and found they could not give whole tooth counts, raising whether the idler should be simple or compound."
      ]},
      { title: "Interfaces", items: [
        "Output shaft team: their shaft and gear sit inside our casing, so bearing seats, shaft position and packaging are agreed jointly.",
        "Countershaft team: their gear meshes with the output gear, so their geometry sets what the casing must hold.",
        "Cross-team decisions are tracked in a shared interface document ranked by urgency, with deadlines in the project plan."
      ]},
      { title: "Milestones", items: [
        "Concept Design Review in the autumn term; Design Review & Manufacturing Readiness Gateway in the spring term.",
        "A transparent prototype casing spinning the gearbox serves as the demo."
      ]}
    ],
    tools: ["Free-body analysis", "Bearing L10 life", "Bolted joints", "Thermal interference fits", "Metal AM (AlSi10Mg)", "Topology optimization", "ISO 6892-1 test planning", "Excel (traceable calculators)"]
  },
  {
    slug: "olympus-rover",
    title: "Mars-Style Mini-Rover for the Olympus Rover Trials",
    dates: "Oct 2026 – Present",
    role: "Mobility Lead, Advanced Stream",
    cover: "images/olympus-rover/iso-cover.png",
    gallery: [
      { src: "images/olympus-rover/concepts.webp", caption: "The four locomotion concepts modeled in SolidWorks for the trade study: rigid skid-steer, rocker-bogie, tracked and passive roll pivot", wide: true },
      { src: "images/olympus-rover/side-view.png", caption: "Side view of the 6-wheel rocker-bogie baseline, with tube-and-gusset rockers and bogies and in-wheel gearmotor stations", wide: true },
      { src: "images/olympus-rover/iso-lid-open.jpg", caption: "Lid removed: the differential sits inside the body, holding it at the average pitch of the two rockers" },
      { src: "images/olympus-rover/differential.png", caption: "Internal bevel-gear differential linking the two rockers" },
      { src: "images/olympus-rover/iso-lid-closed.jpg", caption: "Assembled rover: 3.9 kg against a 5 kg limit, filling 96% of the allowed volume", wide: true }
    ],
    placeholder: { value: "3.9 kg", label: "rocker-bogie rover, against a 5 kg limit" },
    overview: "A 10-member joint Imperial College Space Society and Imperial Planetary Robotics Lab team building a remotely operated Mars-analogue rover for the UKSEDS Olympus Rover Trials (Advanced Stream), a national competition sponsored by Airbus Defence and Space and RAL Space. I lead the mobility subsystem (chassis, locomotion and drivetrain) and its 3-person subteam. The rover must stay within 5 kg, cross very loose sand, 15° slopes and rocks up to 40 cm at the Airbus Mars Yard, and survive a 1 m drop test.",
    stats: [
      { value: "3.9 kg", label: "Rover mass against a 5 kg limit, filling 96% of the allowed volume" },
      { value: "63 g", label: "Landing load the suspension survives in the 1 m drop test (16 mm stopping distance)" },
      { value: "47°", label: "Static tip angle against a 15° slope requirement" },
      { value: "1.3×", label: "Traction margin on a 15° sand slope, from a Bekker–Wong terramechanics model" }
    ],
    sections: [
      { title: "Locomotion concept & sizing", items: [
        "Built a terramechanics sizing model (Bekker–Wong) for wheels and motors on loose sand. It predicted 8.5 mm sinkage, a 1.3× traction margin on a 15° slope and 0.72 N·m per wheel; a 12-case sweep showed wheel width, not motor torque, is the limiting factor.",
        "Ran a weighted trade study of 4 locomotion concepts against 8 criteria under two weightings, then re-scored them with CAD, terramechanics and mass evidence. Followed with a wheel-material trade (printed PLA, TPU, aluminum, rubber) showing the choice hinges on whether the wheels must absorb the drop-test shock.",
        "Compared 4-motor and 2-motor drivetrains on cost (£138 vs £109), mass (960 vs 740 g) and redundancy, and recommended 4 motors to protect the drop-test score. Found that spot turns on loose sand have only a 0.86 margin, and flagged the turning requirement for revision.",
        "Proposed the 6-wheel rocker-bogie (one motor per wheel) as the mobility baseline, adopted by the team for the Preliminary Design Review, on climbing ability (about 110 mm steps vs 98 mm) and design maturity. Re-planned the £500 funding bid around 6 motors without raising the total."
      ]},
      { title: "CAD & drop-test design", items: [
        "Modeled all four locomotion concepts in SolidWorks, scripting the geometry through the SolidWorks API to check each against the 0.03 m³ volume limit.",
        "Developed the rocker-bogie into a 66-component mated assembly: in-wheel gearmotor stations, 20 × 10 × 2 mm tube-and-gusset rockers and bogies, drop-test hardpoints, an internal bevel-gear differential that holds the body at the average pitch of the two rockers, and spring-engaged, power-released lock pins that lock every suspension pivot automatically for the drop test.",
        "Iterated the differential three times, replaced an earlier weight-on-wheels detent with the automatic locks, and verified every build with scripted interference and lock-engagement checks across the full articulation range.",
        "Hand-checked each revision against the drop test. The first check showed that lightening the arms (−52% mass) had cost about 60% of their strength, and fixes raised the suspension to 39 g. After the tube-and-gusset redesign, a bolt-group check found the pivots had become the weak link (20 g); doubled gussets with M4 bolts raised the arms to 63 g landing flat.",
        "A gear, pin and shaft check showed the first internal differential would fail in normal driving, so I specified a housed, twin-spider design with direct shaft locks that meets the same 63 g target."
      ]},
      { title: "Requirements, risk & planning", items: [
        "Traced all 24 mandated requirements and derived 37 more, each with an owner and verification method, and logged 5 inconsistencies in the official specification as questions for the organizers.",
        "Wrote and maintain the mobility design risk register: 49 risks across compliance, the drop test, sand performance, structures and interfaces, each with cause, mitigation, owner and residual score. It currently tracks 5 high risks.",
        "Contributed the team's planning toolkit (work breakdown structure, Gantt chart with critical path, a 21-risk register and a stakeholder analysis), and a budget gap analysis showing the £500 funding bid covered about 40% of the estimated £1.18k cost.",
        "Milestones: Preliminary Design Review in December 2026, Critical Design Review in March 2027, and competition in July 2027."
      ]}
    ],
    tools: ["Terramechanics (Bekker–Wong)", "Weighted trade studies", "SolidWorks & SolidWorks API", "Drop-test hand calculations", "Requirements tracing", "Risk registers", "Team leadership"]
  },
  {
    slug: "rover-drivetrain",
    title: "Rover Drivetrain for the European Rover Challenge",
    dates: "Oct 2026 – Present",
    role: "Drive Subsystem Engineer",
    cover: "images/rover-drivetrain/wheel-tread.jpg",
    gallery: [
      { src: "images/rover-drivetrain/section-labelled.png", caption: "Section through the wheel module: the motor and gearbox sit inside the hub, and the wheel runs on a ball bearing and a plain bearing so the gearbox transmits torque alone", wide: true },
      { src: "images/rover-drivetrain/drive-module.png", caption: "Drive module: motor and gearbox held between plates on steel tie rods, with the wheel coupling on the output shaft" },
      { src: "images/rover-drivetrain/section-hub-detail.jpg", caption: "Detail of the hub: wheel coupling, output shaft and ball bearing" }
    ],
    placeholder: { value: "20.4 N·m", label: "design torque per wheel" },
    overview: "I design the wheel and drivetrain modules for a 50 kg rover that Imperial Planetary Robotics Lab is building from scratch for the European Rover Challenge 2027 in Kraków. The team is targeting a top-10 finish, with a 30° climb, a 1 m/s top speed and under 2 kg of motor and transmission per wheel. In November 2026 I co-presented the drive subsystem's proof-of-concept design review, which was approved to proceed.",
    stats: [
      { value: "20.4 N·m", label: "Design torque per wheel (~70 W), with the pivot turn as the sizing case" },
      { value: "25 : 1", label: "Two-stage planetary rated 33 N·m (1.6× design), 0.8 kg and £46" },
      { value: "25% · 18%", label: "Errors I found in the team's figures for motor speed and power" },
      { value: "101", label: "Values in the engineering register, 49 derived with automatic pass/fail checks" }
    ],
    sections: [
      { title: "Sizing & selection", items: [
        "Built the drivetrain load model from first principles (gradient, rolling resistance, slip, acceleration and efficiency losses). Re-sized the drive for the 50 kg mass limit and made the pivot turn the sizing case, setting a 20.4 N·m design torque and ~70 W per wheel. Found errors in the team's figures that had under-stated motor speed by 25% and power by ~18%.",
        "Ran the motor and gear-ratio trade study. Benchmarked BLDC and stepper motors against torque, speed and mass, showing the geared options were 40–65% over budget. Verified a 350 g drone motor at 25:1 (13.1 A at the design torque against 50 A drivers), estimated its loaded speed from supplier test data, and showed that 20:1 draws 25% more current while 30:1 cannot reach 1 m/s.",
        "Compared spur, belt, bevel-differential, strain-wave, cycloidal and planetary transmissions, then surveyed 15+ off-the-shelf planetary gearboxes. Selected a 25:1 two-stage unit rated at 33 N·m, weighing 0.8 kg and costing £46, within a £100 and 1.7 kg budget."
      ]},
      { title: "Wheel module design", items: [
        "Designed the wheel and drivetrain module in Onshape, with the motor adapter in SolidWorks. The motor and gearbox sit inside the hub of a Ø250 × 150 mm aluminum wheel, held by three water-jet-cut plates on steel tie rods.",
        "The wheel runs on a ball bearing and a plain bearing, so the gearbox transmits torque alone.",
        "Designed a 32-rib slanted tread, chosen over straight and chevron ribs to cut skid-steer torque."
      ]},
      { title: "Risk & systems engineering", items: [
        "Reviewed four years of the lab's competition reports for drivetrain lessons (cracked wheel hubs, over-gripping tires, loosening fasteners, encoder latency) and turned them into design actions.",
        "Identified the main technical risks (motor cooling without propeller airflow, mounting an outrunner motor, starting on a 30° slope) and defined a bench test or design fix for each.",
        "Set up the subsystem's single source of truth: a requirements, decision and action tracker and a 101-value engineering register (sourced given values, assumptions with their basis, and 49 derived values with equations and automatic pass/fail checks). It resolved conflicting design values across the team."
      ]},
      { title: "Requirements", items: [
        "50 kg rover; 30° climb; 1 m/s top speed; under 2 kg of motor and transmission per wheel.",
        "Modular, so a damaged part can be swapped out in the field.",
        "Self-contained electronics, with sensors for odometry and power monitoring."
      ]},
      { title: "Cross-team work", items: [
        "The research branch plans a 2D grid sensor inside the wheels, using machine learning to classify terrain (based on NASA's Barefoot Rover), so the wheel design is being developed jointly."
      ]}
    ],
    tools: ["First-principles drivetrain sizing", "Motor & gear-ratio trade studies", "BLDC motors", "Planetary gearbox selection", "Onshape", "SolidWorks", "Design reviews", "Requirements & risk tracking"]
  },
  {
    slug: "blue-neptune-dip-coater",
    title: "Automated Dip-Coating System for Blue Neptune",
    dates: "Oct 2026 – Present",
    role: "Project Lead",
    cover: "images/blue-neptune-dip-coater/system-iso.jpg",
    coverFit: "contain",
    gallery: [
      { src: "images/blue-neptune-dip-coater/system-side.jpg", caption: "Side view of the integrated system: offset hanger on a linear guide beside the client's coater, vapor chamber above the table, coating bath below" },
      { src: "images/blue-neptune-dip-coater/hanger-bayonet.jpg", caption: "Hanger and bayonet quick release with the electrode path to the substrate" },
      { src: "images/blue-neptune-dip-coater/sliding-doors.jpg", caption: "My sliding bottom doors: two doors on polymer guide rails, geared together and driven by one servo through a single pinion between two racks", wide: true }
    ],
    placeholder: { value: "8", label: "engineers led on a start-up client project" },
    overview: "Blue Neptune is a start-up that makes protective coatings. I lead a team of 8 engineering students designing an ammonia vapor-curing chamber and a quick-release substrate holder, adding a second, automated stage to the company's existing dip coater. I'm the team's main contact with Blue Neptune's CTO and co-founder, running fortnightly client reviews and weekly team meetings towards a December CAD freeze and January prototyping.",
    stats: [
      { value: "8", label: "Engineering students led, across 5 sub-teams" },
      { value: "515 mm", label: "Stack height needed vs. a 365 mm coater reach, solved with an offset hanger" },
      { value: "~3.5 → ~15", label: "Servo torque margin after redesigning hinged doors as sliding doors" },
      { value: "24", label: "Risks in the system risk register, driving design changes" }
    ],
    sections: [
      { title: "Leading the project", items: [
        "Act as the team's main contact with Blue Neptune's CTO and co-founder: fortnightly client reviews with concept and CAD walkthroughs alongside the sub-team designers, plus weekly team meetings.",
        "Ran a requirements gap analysis that exposed 3 uncovered requirements before the first client review, then led a concept review with the CTO that captured 5 new requirements.",
        "Built weighted decision matrices (weights 0–5, scores 1–5) covering 15 concepts across 4 subsystems, and updated them live with the client during the review.",
        "Planned and ran a site survey of the client's coater with a 25-point checklist, and set up a shared web-based tracker (actions, decisions, concept scoring and availability) so all 8 members work from one live record."
      ]},
      { title: "System integration", items: [
        "Built the integrated SolidWorks model of the whole system (coater, offset hanger with linear guide, bayonet quick release with an electrolysis contact path, grippers, vapor chamber, sliding doors and baths) for the client's full size range, up to Ø55 × 175 mm, verified interference-free at the dip and cure positions.",
        "Wrote the interface specification the team now designs to, which resolved conflicting part sizes across 5 sub-teams.",
        "Showed with a height budget that the largest parts needed about 515 mm of stack against a 365 mm coater reach. Redesigned the layout around an offset hanger, with the bath on the fume-hood floor and a linear guide rail that takes a 7–8 N·m offset load off the client's coater, with no modification to the machine.",
        "Designed height-matched bath risers so every part size, from 50 to 175 mm long, dips fully with the same coater travel."
      ]},
      { title: "Detail design", items: [
        "Designed the vapor chamber's automatic bottom doors in SolidWorks to manufacturing level with a full BOM. A swept-path check showed my first, hinged design would pass through the coating bath, so I redesigned it as sliding doors on polymer guide rails: nothing moving enters the bath, the servo carries no holding load, and its torque margin rose from ~3.5 to ~15. Added end stops and open/closed limit switches for a dip interlock.",
        "Generated quick-attach concepts (ball-lock, bayonet, dovetail) for a gripper that moves between the coater and an electrolysis robot arm within minutes. The bayonet was adopted, and I integrated it with a detent catch and an M3 stainless electrode path to the substrate.",
        "Generated rack-and-pinion gripper concepts (manual and motorized) for solid and hollow steel cylinders, and added a 3-point-contact jaw option so only point contacts touch the substrate."
      ]},
      { title: "Materials & risk", items: [
        "Compared borosilicate glass, 316 stainless steel and PETG for the ammonia vapor chamber (finding that tempered food-storage glass could not be drilled safely), and set the system's materials rules: no copper alloys near ammonia, and no polycarbonate or acrylic near ammonia or alcohol vapor.",
        "Reviewed 5 published studies on seal design and ammonia compatibility to inform the chamber's bottom and lid seals.",
        "Ran a full risk assessment (24 risks scored by likelihood × impact, each with an owner and mitigation), maintained as a living register. It drove design changes including the guide rail, a bayonet detent catch and the no-copper-alloy rule."
      ]}
    ],
    tools: ["Client management", "Team leadership", "SolidWorks system integration", "Interface specifications", "Mechanism design", "Materials compatibility", "Risk assessment", "Decision matrices"]
  },
  {
    slug: "ifr-manufacturing",
    title: "Imperial Formula Racing: Manufacturing Team",
    dates: "Oct 2026 – Present",
    role: "Manufacturing Engineer",
    cover: "images/ifr-manufacturing/top-hats.jpg",
    coverPosition: "center 72%", // portrait photo: keep the parts in the hand in view on the home card
    gallery: [
      { src: "images/ifr-manufacturing/divider-drawer.jpg", caption: "Laser-cut 3 mm acrylic dividers (orange) installed in the team's electronics drawer, splitting it into reconfigurable compartments", wide: true },
      { src: "images/ifr-manufacturing/divider-cad.png", caption: "SolidWorks model of a long divider panel, with evenly spaced slots for the interlocking cross-panels", wide: true }
    ],
    placeholder: { value: "15 µm", label: "tolerance band on lathe-turned upright parts" },
    overview: "I was selected as one of 85 members, from more than 300 applicants, for Imperial College London's Formula Student team, which is building the IFR03 combustion car for FSUK 2027. The manufacturing team turns parts around quickly and accurately to toleranced drawings, helping every other subteam get parts through their queues ahead of fire-up and shakedown.",
    stats: [
      { value: "85 of 300+", label: "Applicants selected for the team" },
      { value: "10+ parts", label: "Stainless upright top hats machined, every one passing inspection" },
      { value: "15 / 18 µm", label: "Spigot (f7) and bore (H8) tolerance bands, checked with micrometers and pin gauges" },
      { value: "Ra 3.2", label: "Surface finish to ISO 2768-mK general tolerances" }
    ],
    sections: [
      { title: "Process planning & inspection", items: [
        "Planned two-operation turning processes for stainless-steel suspension upright top hats from engineering drawings, specifying stock, drill-and-ream bores and soft-jaw/collet workholding to hold the f7 spigot and H8 bore fits.",
        "Interpreted ISO fit designations (f7/H8) and general tolerances on the drawings to identify each part's critical features before machining.",
        "Defined inspection methods for precision parts, specifying micrometers and go/no-go pin gauges where tolerance bands were finer than caliper resolution."
      ]},
      { title: "What I've made", items: [
        "Machined a batch of 10+ M5 and M6 top hats on a manual lathe, with every part passing inspection against 15 µm spigot and 18 µm bore tolerance bands.",
        "Manufactured precision turned components from engineering drawings to ISO 2768-mK general tolerances and a Ra 3.2 µm surface finish.",
        "Broadened from manual turning into milling, CNC machining and fabrication/welding, producing further components for the IFR03 build.",
        "Designed in SolidWorks, laser-cut and installed a modular interlocking 3 mm acrylic divider system for the team's electronics drawer, with evenly spaced slots giving reconfigurable compartments (seven cross-panel and three long-panel positions)."
      ]}
    ],
    tools: ["Manual lathe", "Milling & CNC", "Welding", "Process planning", "Micrometers & pin gauges", "ISO fits (f7/H8)", "Laser cutting", "SolidWorks"]
  },
  {
    slug: "compressed-air-car",
    title: "Compressed-Air-Powered Car",
    dates: "Oct 2023 – Jun 2024",
    role: "Manufacturing & Assembly Lead",
    cover: "images/compressed-air-car/cad-assembly.png",
    coverFit: "contain",
    gallery: [],
    galleries: [
      { title: "Built & tested", items: [
        { src: "images/compressed-air-car/build-assembled.jpg", caption: "Finished car: 3D-printed transmission housing with the turned aluminum nozzle" },
        { src: "images/compressed-air-car/build-shafts.jpg", caption: "Machined transmission and turbine shafts alongside their drawings" },
        { src: "images/compressed-air-car/build-chassis.jpg", caption: "Laser-cut acrylic chassis, front wheels, nozzle and transmission housing during assembly", wide: true }
      ]},
      { title: "Design & manufacture", items: [
        { src: "images/compressed-air-car/nozzle-section.png", caption: "Converging-diverging nozzle; A* marks the throat area", wide: true },
        { src: "images/compressed-air-car/turbine-exploded.png", caption: "Turbine sub-assembly: 3D-printed fan, housing and cover" },
        { src: "images/compressed-air-car/lathe-deflection.png", caption: "Machining plan: tailstock support stops the long shaft deflecting under the cutter" }
      ]},
      { title: "Engineering drawing", items: [
        { src: "images/compressed-air-car/drawing-section.jpg", caption: "Section through the rear axle with bearing details (all sheets are in the PDFs below)", wide: true }
      ]}
    ],
    documents: [
      { label: "Full assembly (4 sheets)", href: "images/compressed-air-car/drawing-full-assembly.pdf" },
      { label: "Turbine sub-assembly", href: "images/compressed-air-car/drawing-turbine-subassembly.pdf" },
      { label: "Turbine housing", href: "images/compressed-air-car/drawing-turbine-housing.pdf" },
      { label: "Turbine bearing seat", href: "images/compressed-air-car/drawing-turbine-bearing-seat.pdf" },
      { label: "Bearing housing", href: "images/compressed-air-car/drawing-bearing-housing.pdf" },
      { label: "Front wheel connection", href: "images/compressed-air-car/drawing-front-wheel.pdf" },
      { label: "L-bracket", href: "images/compressed-air-car/drawing-l-bracket.pdf" },
      { label: "Shelf", href: "images/compressed-air-car/drawing-shelf.pdf" }
    ],
    placeholder: { value: "~30 m", label: "on one 2 L tank at 5.5 bar" },
    overview: "Our five-person team designed, built and assembled a small car powered only by a 2 L air tank at 5.5 bar. It had to cover a 25 m straight track while fitting inside a 400 mm × 500 mm envelope. A supersonic nozzle drives a 3D-printed crossflow turbine, which turns the rear axle through a two-stage gear train. As Manufacturing & Assembly Lead, I planned how every part would be made and led the build. In race testing the car covered 30 m at an average of 2.1 m/s, matching our analytical predictions and beating both targets.",
    stats: [
      { value: "30 m · 2.1 m/s", label: "Race-test result vs. targets of 25 m and 2 m/s, matching our predictions" },
      { value: "Mach 1.77", label: "Air-jet speed (~505 m/s) from a converging-diverging nozzle" },
      { value: "h6", label: "Transition-fit tolerance on manually turned steel shafts" },
      { value: "4.8 : 1", label: "Two-stage gear reduction, 1.37 N·m at the axle" }
    ],
    sections: [
      { title: "Manufacture & assembly (my lead role)", items: [
        "Planned the process and material for every part, within the workshop's limits: manual turning and milling, CNC turning, laser cutting and 3D printing, in mild steel, 6082-T6 aluminum, acrylic and ABS.",
        "Manually turned the steel shafts to an h6 transition fit, using tailstock support to prevent deflection and machining in a single setup to keep them concentric.",
        "Machined the aluminum bearing housings and wheel flanges, locating the bolt-hole patterns with a dial indicator and the mill's PCD function.",
        "Wrote dimensional inspection reports for the critical parts, measured with digital calipers, confirming they were within tolerance.",
        "Fixed wheel-misalignment and side-panel deflection risks by adding dowel-pin location and slotted cover supports, and kept a 1 mm turbine running clearance to cut friction."
      ]},
      { title: "Design & analysis", items: [
        "Followed the Total Design process from the product design specification, through weighted concept selection, to a prototype delivered on schedule at each design gate.",
        "Compared four prime movers (direct jet, piston engine, valve-gear pneumatic pistons and a turbine) in a weighted decision matrix; the crossflow turbine won with 68 points against 61 for direct propulsion.",
        "Produced SolidWorks models and BS 8888 drawings: third-angle general assembly and part drawings with a bill of materials.",
        "Supported the analysis: isentropic nozzle flow and the Mach–area relation (area ratio 1.41, choked flow 0.0653 kg/s), turbine torque from control-volume analysis, shaft stress and twist, and L10 bearing life."
      ]}
    ],
    tools: ["SolidWorks", "BS 8888 drawings", "Total Design method", "Compressible flow", "Lathe & mill", "CNC turning", "Laser cutting", "3D printing"]
  },
  {
    slug: "pocket-coin-flipper",
    title: "Pocket Coin Flipper",
    dates: "Feb 2024",
    role: "Design Engineer (Chief Researcher)",
    cover: "images/pocket-coin-flipper/cad-assembly.jpg",
    coverFit: "contain",
    gallery: [],
    galleries: [
      { title: "Concept generation", columns: 3, items: [
        { src: "images/pocket-coin-flipper/concept-rotating-beam.jpg", caption: "Concept: rotating beam" },
        { src: "images/pocket-coin-flipper/concept-crankshaft.jpg", caption: "Concept: crank-slider" },
        { src: "images/pocket-coin-flipper/concept-selected.jpg", caption: "Selected concept: rotating hammer with disc, transmission and two switches" }
      ]},
      { title: "Design & analysis", items: [
        { src: "images/pocket-coin-flipper/cad-casing.png", caption: "CAD of the casing interior", wide: true },
        { src: "images/pocket-coin-flipper/shaft-subassembly.jpg", caption: "Main-shaft sub-assembly: 3:1 bevel gears, disc and deep-groove bearings located by circlips", wide: true },
        { src: "images/pocket-coin-flipper/bar-bending-moment.png", caption: "Bending moment along the 30 mm hammer bar: 0.036 N·m at the root", wide: true }
      ]},
      { title: "Drawings", items: [
        { src: "images/pocket-coin-flipper/drawing-bar.png", caption: "Hammer bar part drawing (Al 6061-T6)", wide: true }
      ]}
    ],
    placeholder: { value: "150×", label: "bending-stress safety margin" },
    overview: "A battery-powered, pocket-sized coin flipper for sports umpires. Working as an external design consultancy for a client, our team of four took it from requirements to a full CAD assembly in one week. A motor-driven hammer strikes the coin from below, then a two-switch system stops the motor and resets the hammer automatically after each flip.",
    stats: [
      { value: "1 week", label: "From requirements to a full CAD assembly, presented to the client" },
      { value: "12.6 W · 1,040 rpm", label: "Brushed DC motor operating point, through a 3:1 bevel-gear reduction" },
      { value: "> 10⁸ cycles", label: "Fatigue life of the hammer bar vs. a 50,000-flip specification" },
      { value: "80 × 100 × 50", label: "Casing size in mm, inside the 10 × 10 × 5 cm pocket limit" }
    ],
    sections: [
      { title: "Specification & concepts", items: [
        "Wrote the product design specification covering customer, performance, life, cost and safety: casing under 10 × 10 × 5 cm, under 300 g, under £30 a unit, 50,000 flips, and coins of 18–30 mm.",
        "Developed and assessed three concepts (a rotating beam, a crank-slider and a fixed-strike hammer), and chose a rotating hammer with a self-resetting two-switch control system."
      ]},
      { title: "Mechanism & drivetrain", items: [
        "Sized the drivetrain from first principles, using energy balance and torque calculations to choose a 3:1 bevel-gear reduction and a brushed DC motor at about 12.6 W and 1,040 rpm.",
        "Reoriented the motor so the whole drivetrain fits within the casing size limit.",
        "Designed the shaft and bearing arrangement with circlips, shoulders and keys, testing layouts in CAD so the motor never interferes with the rotating hammer."
      ]},
      { title: "Detail design & analysis", items: [
        "Structural failure analysis of the aluminum hammer bar covering tension, bending, fatigue (S-N curve: more than 10⁸ cycles) and fracture toughness: safe stress margins and negligible deflection.",
        "Chose materials and processes for a 10,000-unit production run: a carbon-fiber composite disc (safety factor over 2), a 3D-printed PLA button and an SEBS casing with rubber grips.",
        "Produced part drawings and a full CAD assembly, and presented the design to tutors, competing teams and client engineers. Peer feedback led to planned improvements such as adjustable coin slots and a left-handed-friendly layout."
      ]}
    ],
    tools: ["SolidWorks", "Product design specification", "Energy & torque calculations", "Fatigue (S-N)", "Fracture toughness", "Design for production"]
  },
  {
    slug: "flywheel-press-drivetrain",
    title: "Drivetrain Design for a Mechanical Flywheel Press",
    dates: "Jan 2023 – Jun 2023",
    role: "Sole designer",
    cover: "images/flywheel-press-drivetrain/cover.png",
    gallery: [
      { src: "images/flywheel-press-drivetrain/top-view.png", caption: "Plan view: motor, three spur-gear stages, then the V-belt drive and flywheel", wide: true },
      { src: "images/flywheel-press-drivetrain/side-view.png", caption: "Side elevation: the drivetrain sits on a bolted support frame on an extended chassis platform", wide: true },
      { src: "images/flywheel-press-drivetrain/crank-section.png", caption: "Section through the press head showing the crankshaft main bearings", wide: true },
      { src: "images/flywheel-press-drivetrain/drawing-assembly.jpg", caption: "General assembly drawing", wide: true },
      { src: "images/flywheel-press-drivetrain/drawing-shaft.jpg", caption: "Shaft detail drawing: k6/m6 fits, runout tolerances and surface finish", wide: true }
    ],
    documents: [
      { label: "General assembly", href: "images/flywheel-press-drivetrain/drawing-assembly.pdf" },
      { label: "Stage 1 & 2 assembly", href: "images/flywheel-press-drivetrain/drawing-stage-1-2.pdf" },
      { label: "Bill of materials", href: "images/flywheel-press-drivetrain/bill-of-materials.pdf" },
      { label: "Shaft detail", href: "images/flywheel-press-drivetrain/drawing-shaft.pdf" }
    ],
    placeholder: { value: "325 t", label: "press design force" },
    overview: "An individual design project set as a consultancy brief, with me as the consultant engineer on a multi-team industrial project: design the complete drive transmission for a 325-tonne mechanical flywheel press on a chain-link production line, from motor selection to crankshaft. I worked from the client brief and interface data from the feeder, tooling and removal teams, through to a full SolidWorks assembly with a manufacturing plan for every part.",
    stats: [
      { value: "325 t", label: "Design force (3,250 kN) and 9.91 kJ of cutting energy per stroke" },
      { value: "2,935 → 44 rpm", label: "Four-stage reduction: three spur-gear stages and a 12-belt SPC V-belt drive" },
      { value: "15 kW", label: "Motor selected for an 11.5 kW requirement, with a 44% radial-load margin" },
      { value: "257 kg", label: "Ø1 m aluminum flywheel, about half the 500 kg mass limit" }
    ],
    sections: [
      { title: "What I designed", items: [
        "Worked out the press requirements from first principles: laid out 5 chain links per stroke to maximize output, then calculated a 3,250 kN press force, 9.91 kJ cutting energy and an 11.5 kW power requirement.",
        "Selected a 15 kW Leroy-Somer AC induction motor and checked it against bearing radial-load limits (151 daN service-life-adjusted load vs. 270 daN allowed).",
        "Developed a four-stage reduction from 2,935 rpm down to about 44 rpm: three spur-gear stages plus a 12-belt SPC V-belt drive whose slip gives the shock protection the brief required.",
        "Sized the gears (module 5, 45 mm face width) against the minimum face widths I calculated, and specified 214M15 / 045M10 steels.",
        "Designed a 257 kg aluminum flywheel (Ø1,000 mm) to store the cutting energy and keep speed fluctuation low.",
        "Detail-designed the shafts and crankshaft (shoulders, fillets, chamfers and keyed shaft–hub joints), the bearing housings, and a bolted support frame of rectangular hollow sections on an extended chassis platform.",
        "Built the full SolidWorks assembly with a compact footprint, clear of the feeder, tooling and removal subsystems and the operator zone."
      ]},
      { title: "Design for manufacture & handover", items: [
        "Planned machining for every part (turning, milling, drilling, tapping and welding) for a 15-unit batch.",
        "Limited fasteners to two M16 bolt sizes (M16 × 45 and M16 × 90) and one key size (14 × 9 × 95 mm) across all shafts to simplify production.",
        "Passed the key design data (thickness, cutting rate and mass flows) to the other subsystem teams, and presented the design in a technical briefing."
      ]},
      { title: "Component selection", items: [
        "Leroy-Somer (motor), HPC (spur gears), Optibelt (SPC V-belt pulleys and taper bushes), SKF (UCP pillow blocks, deep-groove and cylindrical roller bearings) and metals4u (structural sections)."
      ]}
    ],
    tools: ["SolidWorks", "Gear & shaft design", "Flywheel sizing", "Motor selection", "Bearing selection", "DFM"]
  },
  {
    slug: "transient-heat-conduction",
    title: "Numerical Modeling of Transient Heat Conduction",
    dates: "Mar 2024",
    role: "Solver & analysis",
    cover: "images/transient-heat-conduction/profiles.png",
    coverFit: "contain", // plot on white: show whole rather than crop
    gallery: [
      { src: "images/transient-heat-conduction/animation.gif", caption: "Animated temperature distribution over the 20-minute run", wide: true },
      { src: "images/transient-heat-conduction/surface-3d.png", caption: "T(x, t) surface over the full 20 minutes", wide: true }
    ],
    galleries: [
      { title: "Stability study", columns: 3, items: [
        { src: "images/transient-heat-conduction/ftcs-r0.5.png", caption: "FTCS at r = 0.5: stable" },
        { src: "images/transient-heat-conduction/ftcs-r0.502.png", caption: "FTCS at r = 0.502: diverges to ~10²⁸ °C" },
        { src: "images/transient-heat-conduction/cn-r0.502.png", caption: "Crank–Nicolson at r = 0.502: stays stable" }
      ]}
    ],
    code: [
      { label: "explicit_method.py (FTCS)", src: "images/transient-heat-conduction/explicit_method.py" },
      { label: "implicit_method.py (Crank–Nicolson)", src: "images/transient-heat-conduction/implicit_method.py" }
    ],
    placeholder: { value: "r = 0.5", label: "FTCS stability limit, confirmed" },
    overview: "We modeled a 1 m copper wire at 20 °C with one end suddenly held at 100 °C, setting up the 1D heat equation ∂T/∂t = α ∂²T/∂x² (α = 1.17 × 10⁻⁴ m²/s), a parabolic PDE, with Dirichlet boundary conditions over 20 minutes. We derived the finite-difference discretizations and wrote two Python solvers, explicit FTCS and implicit Crank–Nicolson, and compared their accuracy, stability and mesh convergence.",
    stats: [
      { value: "10²⁸ °C", label: "FTCS blow-up at r = 0.502, just past its stability limit" },
      { value: "Stable", label: "Crank–Nicolson at both r values: unconditionally stable" },
      { value: "30×", label: "Grid refinement (dx = 0.3 → 0.01 m) to demonstrate convergence" }
    ],
    sections: [
      { title: "Method", items: [
        "Explicit Forward-Time Central-Space (FTCS) scheme.",
        "Implicit Crank–Nicolson scheme, solved as a tridiagonal linear system at each time step.",
        "Backward Euler considered and rejected as only first-order accurate in time.",
        "Grid study at dx = 0.3, 0.1 and 0.01 m, and a stability study around the FTCS limit."
      ]},
      { title: "Findings", items: [
        "At fine meshes both methods agreed closely and converged smoothly.",
        "After 20 minutes the wire was still transient, heading toward the linear steady-state profile, with points near the hot end heating faster.",
        "Crank–Nicolson is the better choice: second-order in time and space and stable at large time steps. FTCS is simpler but needs small steps, so it costs more computation.",
        "Limitations: the model ignores convective and radiative losses from the wire's surface."
      ]},
      { title: "Outputs", items: [
        "Temperature profiles at set times, temperature–time curves at fixed points, an animated temperature distribution and a 3D surface plot of T(x, t).",
        "A technical summary of under 1,000 words justifying each method choice over alternatives such as Backward Euler."
      ]}
    ],
    tools: ["Python", "NumPy", "Matplotlib", "Finite differences", "Stability analysis"]
  }
];
