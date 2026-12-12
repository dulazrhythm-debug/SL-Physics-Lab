const PRACTICALS_43 = [
  {
    num: 1,
    id: "p01-vernier-caliper",
    has2D: "vernier",
    unit: { si: "01. මිනුම් උපකරණ", en: "01. Measurement" },
    name: { si: "වර්නියර් කැලිපරය භාවිතයෙන් මිනුම් ගැනීම", en: "Vernier Caliper Measurements" },
    aim: {
      si: "බාහිර හනු, අභ්‍යන්තර හනු සහ ගැඹුර මනින කූර (LC = 0.01 cm) භාවිතයෙන් වස්තුවක බාහිර විෂ්කම්භය, අභ්‍යන්තර විෂ්කම්භය සහ ගැඹුර මැනීම.",
      en: "Measure external diameter, internal bore diameter, and depth using external jaws, internal jaws, and depth rod (LC = 0.01 cm)."
    },
    apparatus: {
      si: [
        "වර්නියර් කැලිපරය (LC = 0.01 cm — බාහිර හනු, අභ්‍යන්තර හනු, ගැඹුර මනින කූර සහිත)",
        "ලෝහ සිලින්ඩරය / බ්ලොක් එක (බාහිර මිනුමට)",
        "හිස් වළල්ල / බට කැබැල්ල (අභ්‍යන්තර විෂ්කම්භයට)",
        "කුඩා කෝප්පය / සිලින්ඩරාකාර භාජනය (ගැඹුර මැනීමට)"
      ],
      en: [
        "Vernier Caliper (LC = 0.01 cm — external jaws, internal jaws, depth rod)",
        "Metal cylinder / block (external dimension)",
        "Hollow ring / tube piece (internal bore diameter)",
        "Small vessel / cup (depth measurement)"
      ]
    },
    guards: {
      si: [
        "වැරදි අදහස: වර්නියර් පරිමාණයේ 10 VSD = 10 MSD යැයි සිතීම. නිවැරදි: 10 VSD = 9 MSD → LC = 0.01 cm.",
        "වැරදි අදහස: හනු හෝ depth rod drag කරනකොට වස්තුවේ සැබෑ ප්‍රමාණය (size) වෙනස් වීම. සැබෑ වස්තුවේ size එක ස්ථිරයි.",
        "ගැඹුර මනින විට කැලිපරයේ පාදය කෝප්පයේ මුඛය මත හරි තිරස්ව තබා කූර පතුලට ස්පර්ශ කරන්න."
      ],
      en: [
        "Misconception: Assuming 10 VSD = 10 MSD. True: 10 VSD = 9 MSD → LC = 0.01 cm.",
        "Misconception: Sample size changes while dragging; actual sample dimensions stay fixed.",
        "For depth, keep the main scale beam flush across the rim while lowering the depth rod to the base."
      ]
    },
    procedure: {
      si: [
        "බාහිර හනු, අභ්‍යන්තර හනු හෝ ගැඹුර මනින කූර අදාළ mode එක තෝරන්න.",
        "2D canvas එක මත drag කර හෝ slider මඟින් වර්නියර් පරිමාණය වස්තුවට ස්පර්ශ වන තෙක් චලනය කරන්න.",
        "වර්නියර් '0' ට වම් පසින් ඇති ප්‍රධාන පරිමාණ කොටස (MSR) සහ සමපාත වන වර්නියර් කොටස (VSD) කියවන්න.",
        "Final Reading = MSR + (VSD × 0.01 cm) ලෙස ගණනය කරන්න."
      ],
      en: [
        "Select External Jaws, Internal Jaws, or Depth Rod mode.",
        "Drag directly on the 2D canvas or use the slider until the measuring part contacts the sample.",
        "Read Main Scale Reading (MSR) before vernier zero and coinciding Vernier division (VSD).",
        "Compute Final Reading = MSR + (VSD × 0.01 cm)."
      ]
    }
  },
  {
    num: 2,
    id: "p02-micrometer-screw-gauge",
    has2D: null,
    unit: { si: "01. මිනුම් උපකරණ", en: "01. Measurement" },
    name: { si: "මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය", en: "Micrometer Screw Gauge" },
    aim: {
      si: "0.5 mm pitch සහ 50 thimble divisions (LC = 0.01 mm) සහිත මයික්‍රොමීටරයෙන් කුඩා කම්බියක විෂ්කම්භය මැනීම.",
      en: "Measure thin wire diameter using a 0.5 mm pitch, 50-division thimble micrometer (LC = 0.01 mm)."
    },
    apparatus: {
      si: ["මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය (Ratchet stop සහිත)", "පරීක්ෂණ කම්බිය"],
      en: ["Micrometer Screw Gauge (with ratchet stop)", "Test wire sample"]
    },
    guards: {
      si: [
        "වැරදි අදහස: 0.5 mm අර්ධ-මිලිමීටර කොටස පෙනෙන විට එය අමතක කිරීම.",
        "Ratchet එක භාවිතා කරන්න (click 2–3 ක්) — spindle එක බලෙන් කරකවා reading වෙනස් නොකරන්න."
      ],
      en: [
        "Misconception: Missing a visible 0.5 mm half-millimetre mark on the sleeve.",
        "Always turn using the ratchet stop until 2–3 clicks; do not force the thimble."
      ]
    },
    procedure: {
      si: [
        "Anvil සහ spindle ස්පර්ශ කර ශුන්‍ය දෝෂය බලන්න.",
        "කම්බිය තබා ratchet එකෙන් සුමටව තද කරන්න.",
        "Sleeve පරිමාණයෙන් MSR (0.5 mm කොටස් ගණන) සහ datum රේඛාවට සමපාත Thimble කොටස (CSD) ගන්න.",
        "Reading = MSR + (CSD × 0.01 mm) ලෙස සොයන්න."
      ],
      en: [
        "Bring anvil and spindle together to check zero error.",
        "Insert wire and tighten gently using the ratchet.",
        "Read sleeve MSR (including 0.5 mm marks) and coinciding circular/thimble division (CSD).",
        "Calculate Reading = MSR + (CSD × 0.01 mm)."
      ]
    }
  },
  {
    num: 3,
    id: "p03-travelling-microscope-bore",
    has2D: null,
    unit: { si: "01. මිනුම් උපකරණ", en: "01. Measurement" },
    name: { si: "සංචාරක අන්වීක්ෂයෙන් කේශනාලිකාවක අභ්‍යන්තර විෂ්කම්භය", en: "Travelling Microscope: Bore Diameter" },
    aim: {
      si: "සංචාරක අන්වීක්ෂය (LC = 0.001 cm) භාවිතයෙන් කේශනාලිකාවක (capillary tube) අභ්‍යන්තර විෂ්කම්භය මැනීම.",
      en: "Measure internal bore diameter of a capillary tube using a travelling microscope (LC = 0.001 cm)."
    },
    apparatus: {
      si: ["සංචාරක අන්වීක්ෂය (LC = 0.001 cm)", "කේශනාලිකාව", "ස්ථාවර රඳවනය / Stand"],
      en: ["Travelling microscope (LC = 0.001 cm)", "Capillary tube", "Clamp/holder stand"]
    },
    guards: {
      si: [
        "වැරදි අදහස: එක් දිශාවකට පමණක් screw එක කරකවා backlash error ඇති කිරීම.",
        "අවසන් fine adjustment එක සැමවිටම එකම දිශාවකට කරකවා backlash වළක්වන්න."
      ],
      en: [
        "Misconception: Reversing screw direction on final fine adjustment and introducing backlash.",
        "Make final fine adjustments in a single direction to avoid backlash."
      ]
    },
    procedure: {
      si: [
        "Eyepiece focus කර cross-wire පැහැදිලි කරගන්න.",
        "කේශනාලිකාවේ වම් සහ දකුණු අභ්‍යන්තර බිත්ති වලට cross-wire alignment කර horizontal readings ගන්න.",
        "ඉහළ සහ පහළ අභ්‍යන්තර බිත්ති වලට vertical readings ගෙන විෂ්කම්භ දෙකේ මධ්‍යන්‍යය සොයන්න."
      ],
      en: [
        "Focus eyepiece so cross-wires are sharp.",
        "Align cross-wire with left and right inner bore edges for horizontal readings.",
        "Align with top and bottom inner edges for vertical readings and average both diameters."
      ]
    }
  },
  {
    num: 4,
    id: "p04-spherometer",
    has2D: null,
    unit: { si: "01. මිනුම් උපකරණ", en: "01. Measurement" },
    name: { si: "ගෝලමානය මඟින් වක්‍රතා අරය (R) සෙවීම", en: "Radius of Curvature (R) Using Spherometer" },
    aim: {
      si: "ගෝලමානයෙන් උන්නතාංකය (h) සහ පාද තුන අතර දුර (l) මැන වක්‍ර පෘෂ්ඨයක වක්‍රතා අරය R = l²/(6h) + h/2 සොයන්න.",
      en: "Measure sagitta h and leg separation l to find radius of curvature R = l²/(6h) + h/2."
    },
    apparatus: {
      si: ["ගෝලමානය", "තැටි වීදුරු / Plane glass plate", "වක්‍ර කාච / Spherical surface", "කඩදාසි කැබැල්ලක් / මීටර් කෝදුව"],
      en: ["Spherometer", "Plane glass plate", "Curved surface", "Tissue paper strip / metre rule"]
    },
    guards: {
      si: [
        "වැරදි අදහස: l යනු pitch එක හෝ ගෝලයේ අරය ලෙස වැරදිව ගැනීම.",
        "ස්පර්ශය පරීක්ෂා කිරීමේදී කඩදාසි තීරුව ඇද බලන්න; තදින් තද නොකරන්න."
      ],
      en: [
        "Misconception: Confusing leg spacing l with screw pitch.",
        "Test contact gently using a thin paper strip rather than pressing hard."
      ]
    },
    procedure: {
      si: [
        "Pitch (10 revolutions වලට මධ්‍ය ඉස්කුරුප්පුව ගමන් කළ දුර / 10) සහ LC සොයන්න.",
        "තැටි වීදුරුව මත මධ්‍ය තුඩ ස්පර්ශ වන පාඨාංකය (a) ගන්න.",
        "වක්‍ර පෘෂ්ඨය මත පාඨාංකය (b) ගෙන h = |a - b| සොයා R ගණනය කරන්න."
      ],
      en: [
        "Determine pitch and least count of the spherometer.",
        "Record reading (a) when central tip just touches plane glass.",
        "Record reading (b) on curved surface, compute h = |a - b|, and calculate R."
      ]
    }
  },
  {
    num: 5,
    id: "p05-parallelogram-forces",
    has2D: null,
    unit: { si: "02. යාන්ත්‍ර විද්‍යාව", en: "02. Mechanics" },
    name: { si: "බල සමාන්තරාස්‍ර නියමය සත්‍යාපනය", en: "Parallelogram Law of Forces" },
    aim: {
      si: "සමතල තලයක ක්‍රියා කරන සමගාමී බල තුනක සමතුලිතතාව මඟින් බල සමාන්තරාස්‍ර නියමය සත්‍යාපනය කිරීම.",
      en: "Verify parallelogram law of forces using equilibrium of three coplanar concurrent forces."
    },
    apparatus: {
      si: ["බල පුවරුව / Drawing board", "කප්පි දෙකක් (Pulleys)", "බර තැටි සහ ස්කන්ධ (Slotted weights)", "නූල්, සුදු කඩදාසි, පැන්සල්"],
      en: ["Force board", "Two pulleys", "Hangers and slotted weights", "String, white sheet, pencil"]
    },
    guards: {
      si: [
        "වැරදි අදහස: කප්පි ඝර්ෂණය සහ නූලේ බර සම්පූර්ණයෙන් නොසලකා හැරීම.",
        "කප්පි නිදහසේ කරකැවෙන බව තහවුරු කර බර තැටි පුවරුවේ නොගෑවෙන සේ තබන්න."
      ],
      en: [
        "Misconception: Ignoring pulley friction or weights touching the board.",
        "Ensure pulleys rotate freely and weights hang clear of the board."
      ]
    },
    procedure: {
      si: [
        "කඩදාසිය පුවරුවේ සවි කර P, Q බර එල්ලූ නූල් කප්පි හරහා යවා මධ්‍යයේ W බර එල්ලන්න.",
        "පද්ධතිය සමතුලිත වූ පසු නූල් වල දිශා කඩදාසියේ ලකුණු කරන්න.",
        "පරිමාණයකට සමාන්තරාස්‍රය ඇඳ විකර්ණයේ දිග සහ දිශාව W සමඟ සසඳන්න."
      ],
      en: [
        "Fix paper on board, hang weights P, Q over pulleys and central weight W.",
        "Mark string directions once system reaches equilibrium.",
        "Construct vector parallelogram to scale and compare diagonal with W."
      ]
    }
  }
];

const EXTRA_TOPICS_06_TO_43 = [
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ඝර්ෂණ සංගුණකය සෙවීම (ආනත තලය)", en: "Coefficient of Friction (Inclined Plane)" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "නිව්ටන්ගේ දෙවන නියමය සත්‍යාපනය", en: "Verification of Newton's Second Law" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ගුරුත්ව කේන්ද්‍රය (Center of Gravity) සෙවීම", en: "Center of Gravity of a Lamina" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ඝූර්ණ නියමය (Principle of Moments) සත්‍යාපනය", en: "Principle of Moments" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ද්‍රවයක ඝනත්වය (Hydrometer / Eureka Can)", en: "Density via Archimedes / Eureka Can" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සාපේක්ෂ ඝනත්වය (Specific Gravity Bottle)", en: "Relative Density Using R.D. Bottle" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "හුක්ගේ නියමය සහ දඟර ස්ප්‍රින්ගයක නියතය", en: "Hooke's Law & Helical Spring Constant" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "යං මාපාංකය (Young's Modulus - Searle / Wire)", en: "Young's Modulus of a Wire" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සරල අවලම්බයෙන් g සෙවීම", en: "Acceleration Due to Gravity (Simple Pendulum)" },
  { unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සංයුක්ත අවලම්බයෙන් g සහ k සෙවීම", en: "Compound Pendulum (g & Radius of Gyration)" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සොනෝමීටරය — සංඛ්‍යාතයට එරෙහිව 1/l ප්‍රස්තාරය", en: "Sonometer: Frequency vs Inverse Length (1/l)" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සොනෝමීටරය — සංඛ්‍යාතයට එරෙහිව √T ප්‍රස්තාරය", en: "Sonometer: Frequency vs √Tension" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "අනුනාද වායු කඳ — වාතයේ ධ්වනි ප්‍රවේගය", en: "Resonance Air Column & End Correction" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "ප්‍රිස්මයක අවම අපගමන කෝණය සහ වර්තනාංකය", en: "Minimum Deviation & Refractive Index of Prism" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "උත්තල කාචයක නාභිය දුර (u-v / 1/u-1/v)", en: "Focal Length of Convex Lens (u–v Graph)" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "අවතල කාචයක නාභිය දුර (උත්තල කාච සංයෝජනය)", en: "Focal Length of Concave Lens with Convex Lens" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "උත්තල දර්පණයක වක්‍රතා අරය / නාභිය දුර", en: "Focal Length of Convex Mirror" },
  { unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සංචාරක අන්වීක්ෂයෙන් වීදුරු කුට්ටියක වර්තනාංකය", en: "Refractive Index by Real & Apparent Depth" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "උෂ්ණත්වමානයක ස්ථාවර ලක්ෂ්‍ය ක්‍රමාංකනය", en: "Calibration of a Thermometer" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "විශිෂ්ට තාප ධාරිතාව (මිශ්‍රණ ක්‍රමය)", en: "Specific Heat Capacity by Method of Mixtures" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "ද්‍රවයක විශිෂ්ට තාප ධාරිතාව (සිසිලන වක්‍රය)", en: "Specific Heat Capacity by Cooling Curve" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "අයිස් විලයනයේ විශිෂ්ට ගුප්ත තාපය", en: "Specific Latent Heat of Fusion of Ice" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "වාෂ්පීකරණයේ විශිෂ්ට ගුප්ත තාපය", en: "Specific Latent Heat of Vaporization of Steam" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "බොයිල්ගේ නියමය (වායු පීඩනය සහ පරිමාව)", en: "Boyle's Law Verification" },
  { unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "චාල්ස්ගේ නියමය / වායු තාප ප්‍රසාරණය", en: "Thermal Expansion of Air at Constant Pressure" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "ඕම්ගේ නියමය — I ට එරෙහිව V ප්‍රස්තාරය", en: "Ohm's Law & Resistance from V–I Graph" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "කම්බියක ප්‍රතිරෝධකතාව (Resistivity)", en: "Resistivity of a Wire Using Metre Rule & Ammeter-Voltmeter" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "මීටර් සේතුවෙන් නොදන්නා ප්‍රතිරෝධය (X)", en: "Unknown Resistance Using Metre Bridge" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "ප්‍රතිරෝධ ශ්‍රේණිගත සහ සමාන්තරගත සංයෝජන", en: "Series and Parallel Resistance Combinations" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "කෝෂයක අභ්‍යන්තර ප්‍රතිරෝධය (r) සෙවීම", en: "Internal Resistance of a Cell" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "විභවමානයෙන් කෝෂ දෙකක වි.ගා.බ. සැසඳීම", en: "Comparing EMFs Using a Potentiometer" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "විභවමානයෙන් කුඩා විභව අන්තරයක් මැනීම", en: "Measuring Small Potential Difference via Potentiometer" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "තාප විද්‍යුත් යුග්මයක (Thermocouple) වි.ගා.බ.", en: "Thermocouple EMF vs Temperature" },
  { unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "චුම්භක ක්ෂේත්‍ර රේඛා සහ උදාසීන ලක්ෂ්‍ය (Neutral Points)", en: "Magnetic Field Lines & Neutral Points of Bar Magnet" },
  { unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "PN සන්ධි ඩයෝඩයක ඉදිරි සහ පසු නැඹුරු ලක්ෂණ", en: "PN Junction Diode Forward & Reverse I–V Characteristics" },
  { unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "LDR හෝ Thermistor ප්‍රතිරෝධ වෙනස නිරීක්ෂණය", en: "LDR / Thermistor Resistance Response" },
  { unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "තාර්කික ද්වාර (Logic Gates - AND, OR, NOT, NAND)", en: "Logic Gates Truth Table Verification" },
  { unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "Transistor Common-Emitter Switch / Amplifier", en: "Transistor Switching Characteristics" }
];

EXTRA_TOPICS_06_TO_43.forEach((item, idx) => {
  const num = idx + 6;
  PRACTICALS_43.push({
    num,
    id: `p${String(num).padStart(2, "0")}`,
    has2D: null,
    unit: { si: item.unitSi, en: item.unitEn },
    name: { si: item.si, en: item.en },
    aim: {
      si: `${item.si} — NIE A/L භෞතික විද්‍යා නිර්දේශයට අනුව මිනුම්, ප්‍රස්තාර සහ නිගමන ලබා ගැනීම.`,
      en: `${item.en} — record accurate observations, plot graphs, and draw conclusions per NIE A/L Physics.`
    },
    apparatus: {
      si: [
        `${item.si} සඳහා අදාළ ප්‍රධාන උපකරණ කට්ටලය`,
        "මිනුම් උපකරණ (Meter rule / Stopwatch / Multimeter — අවශ්‍ය පරිදි)",
        "බල සැපයුම / ආධාරක (අවශ්‍ය පරිදි)"
      ],
      en: [
        `Primary apparatus set for ${item.en}`,
        "Measuring instruments (rule / timer / meters as applicable)",
        "Power supply / support stand (as applicable)"
      ]
    },
    guards: {
      si: [
        "වැරදි අදහස: උපකරණයේ කුඩාතම මිනුම (Least count) හෝ ඒකක (SI units) නොසලකා හැරීම.",
        "2D simulation සම්පූර්ණ කරන තෙක් මෙහි ඇති උපකරණ සහ පියවර syllabus මඟපෙන්වීමක් ලෙස පමණක් භාවිත කරන්න."
      ],
      en: [
        "Misconception: Ignoring least count, zero error, or SI unit conversions.",
        "Full interactive 2D apparatus for this item is scheduled in the next simulation batch."
      ]
    },
    procedure: {
      si: [
        "ප්‍රායෝගිකයට අදාළ උපකරණ නිවැරදිව සකස් කර සම්බන්ධතා/පිහිටුම් පරීක්ෂා කරන්න.",
        "ස්වායත්ත විචල්‍යය (Independent variable) ක්‍රමානුකූලව වෙනස් කර පාඨාංක 6–8 ක් ගන්න.",
        "ප්‍රස්තාරයක් ඇඳ අනුක්‍රමණය (Gradient) හෝ අන්තඃඛණ්ඩයෙන් අපේක්ෂිත භෞතික රාශිය සොයන්න."
      ],
      en: [
        "Arrange the required apparatus and verify connections/alignment before switching on.",
        "Vary the independent variable systematically to collect 6–8 readings.",
        "Plot a suitable linear graph and determine the required physical quantity from gradient/intercept."
      ]
    }
  });
});
