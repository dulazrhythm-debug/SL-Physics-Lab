const PRACTICALS_43 = [
  {
    num: 1,
    id: "p01-vernier-caliper",
    labKey: "p01-vernier-caliper",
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
    labKey: "p02-micrometer-screw-gauge",
    unit: { si: "01. මිනුම් උපකරණ", en: "01. Measurement" },
    name: { si: "මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය", en: "Micrometer Screw Gauge" },
    aim: {
      si: "0.5 mm pitch සහ 50 thimble divisions (LC = 0.01 mm) සහිත මයික්‍රොමීටරයෙන් කම්බි / සිහින් වස්තු වල විෂ්කම්භය හෝ ඝනකම මැනීම.",
      en: "Measure diameter or thickness of NIE specimens using a 0.5 mm pitch, 50-division thimble micrometer (LC = 0.01 mm)."
    },
    apparatus: {
      si: [
        "මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය (LC = 0.01 mm, Ratchet stop සහිත)",
        "තඹ කම්බිය / නයික්‍රෝම් කම්බිය / සිහින් ලෝහ කූර / තැටි වීදුරු තහඩුව"
      ],
      en: [
        "Micrometer Screw Gauge (LC = 0.01 mm, with ratchet stop)",
        "Copper wire / nichrome wire / fine steel rod / glass plate"
      ]
    },
    guards: {
      si: [
        "වැරදි අදහස: 0.5 mm අර්ධ-මිලිමීටර කොටස පෙනෙන විට එය අමතක කිරීම.",
        "Ratchet එක භාවිතා කරන්න (click 2–3 ක්) — spindle එක බලෙන් කරකවා reading වෙනස් නොකරන්න.",
        "ශුන්‍ය දෝෂයක් (Zero error) ඇත්නම් අවසන් පාඨාංකයෙන් නිවැරදි කරන්න."
      ],
      en: [
        "Misconception: Missing a visible 0.5 mm half-millimetre mark on the sleeve.",
        "Always turn using the ratchet stop until 2–3 clicks; do not force the thimble.",
        "Apply zero error correction if a zero error is present."
      ]
    },
    procedure: {
      si: [
        "Anvil සහ spindle ස්පර්ශ කර ශුන්‍ය දෝෂය පරීක්ෂා කරන්න.",
        "කම්බිය හෝ වස්තුව තබා ratchet එකෙන් සුමටව තද කරන්න.",
        "Sleeve පරිමාණයෙන් MSR (0.5 mm කොටස් ගණන) සහ datum රේඛාවට සමපාත Thimble කොටස (CSD) ගන්න.",
        "Reading = MSR + (CSD × 0.01 mm) ලෙස සොයා ශුන්‍ය දෝෂය ඇත්නම් නිවැරදි කරන්න."
      ],
      en: [
        "Bring anvil and spindle together to check zero error.",
        "Place the specimen and tighten gently using the ratchet.",
        "Read sleeve MSR (including 0.5 mm marks) and coinciding circular/thimble division (CSD).",
        "Calculate Reading = MSR + (CSD × 0.01 mm) and apply zero error correction."
      ]
    }
  }
];

const EXTRA_TOPICS_03_TO_43 = [
  { num: 3, id: "p03-travelling-microscope-bore", unitSi: "01. මිනුම් උපකරණ", unitEn: "01. Measurement", si: "සංචාරක අන්වීක්ෂයෙන් කේශනාලිකාවක අභ්‍යන්තර විෂ්කම්භය", en: "Travelling Microscope: Bore Diameter" },
  { num: 4, id: "p04-spherometer", unitSi: "01. මිනුම් උපකරණ", unitEn: "01. Measurement", si: "ගෝලමානය මඟින් වක්‍රතා අරය (R) සෙවීම", en: "Radius of Curvature (R) Using Spherometer" },
  { num: 5, id: "p05-parallelogram-forces", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "බල සමාන්තරාස්‍ර නියමය සත්‍යාපනය", en: "Parallelogram Law of Forces" },
  { num: 6, id: "p06-coefficient-of-friction", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ඝර්ෂණ සංගුණකය සෙවීම (ආනත තලය)", en: "Coefficient of Friction (Inclined Plane)" },
  { num: 7, id: "p07-newtons-second-law", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "නිව්ටන්ගේ දෙවන නියමය සත්‍යාපනය", en: "Verification of Newton's Second Law" },
  { num: 8, id: "p08-center-of-gravity", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ගුරුත්ව කේන්ද්‍රය (Center of Gravity) සෙවීම", en: "Center of Gravity of a Lamina" },
  { num: 9, id: "p09-principle-of-moments", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ඝූර්ණ නියමය (Principle of Moments) සත්‍යාපනය", en: "Principle of Moments" },
  { num: 10, id: "p10-density-hydrometer-eureka", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "ද්‍රවයක ඝනත්වය (Hydrometer / Eureka Can)", en: "Density via Archimedes / Eureka Can" },
  { num: 11, id: "p11-specific-gravity-bottle", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සාපේක්ෂ ඝනත්වය (Specific Gravity Bottle)", en: "Relative Density Using R.D. Bottle" },
  { num: 12, id: "p12-hookes-law-spring", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "හුක්ගේ නියමය සහ දඟර ස්ප්‍රින්ගයක නියතය", en: "Hooke's Law & Helical Spring Constant" },
  { num: 13, id: "p13-youngs-modulus-wire", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "යං මාපාංකය (Young's Modulus - Searle / Wire)", en: "Young's Modulus of a Wire" },
  { num: 14, id: "p14-simple-pendulum-g", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සරල අවලම්බයෙන් g සෙවීම", en: "Acceleration Due to Gravity (Simple Pendulum)" },
  { num: 15, id: "p15-compound-pendulum", unitSi: "02. යාන්ත්‍ර විද්‍යාව", unitEn: "02. Mechanics", si: "සංයුක්ත අවලම්බයෙන් g සහ k සෙවීම", en: "Compound Pendulum (g & Radius of Gyration)" },
  { num: 16, id: "p16-sonometer-frequency-length", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සොනෝමීටරය — සංඛ්‍යාතයට එරෙහිව 1/l ප්‍රස්තාරය", en: "Sonometer: Frequency vs Inverse Length (1/l)" },
  { num: 17, id: "p17-sonometer-frequency-tension", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සොනෝමීටරය — සංඛ්‍යාතයට එරෙහිව √T ප්‍රස්තාරය", en: "Sonometer: Frequency vs √Tension" },
  { num: 18, id: "p18-resonance-air-column", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "අනුනාද වායු කඳ — වාතයේ ධ්වනි ප්‍රවේගය", en: "Resonance Air Column & End Correction" },
  { num: 19, id: "p19-prism-minimum-deviation", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "ප්‍රිස්මයක අවම අපගමන කෝණය සහ වර්තනාංකය", en: "Minimum Deviation & Refractive Index of Prism" },
  { num: 20, id: "p20-convex-lens-focal-length", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "උත්තල කාචයක නාභිය දුර (u-v / 1/u-1/v)", en: "Focal Length of Convex Lens (u–v Graph)" },
  { num: 21, id: "p21-concave-lens-focal-length", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "අවතල කාචයක නාභිය දුර (උත්තල කාච සංයෝජනය)", en: "Focal Length of Concave Lens with Convex Lens" },
  { num: 22, id: "p22-convex-mirror-focal-length", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "උත්තල දර්පණයක වක්‍රතා අරය / නාභිය දුර", en: "Focal Length of Convex Mirror" },
  { num: 23, id: "p23-real-apparent-depth-microscope", unitSi: "03. දෝලන සහ තරංග", unitEn: "03. Oscillations & Waves", si: "සංචාරක අන්වීක්ෂයෙන් වීදුරු කුට්ටියක වර්තනාංකය", en: "Refractive Index by Real & Apparent Depth" },
  { num: 24, id: "p24-thermometer-calibration", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "උෂ්ණත්වමානයක ස්ථාවර ලක්ෂ්‍ය ක්‍රමාංකනය", en: "Calibration of a Thermometer" },
  { num: 25, id: "p25-specific-heat-mixtures", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "විශිෂ්ට තාප ධාරිතාව (මිශ්‍රණ ක්‍රමය)", en: "Specific Heat Capacity by Method of Mixtures" },
  { num: 26, id: "p26-specific-heat-cooling", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "ද්‍රවයක විශිෂ්ට තාප ධාරිතාව (සිසිලන වක්‍රය)", en: "Specific Heat Capacity by Cooling Curve" },
  { num: 27, id: "p27-latent-heat-of-fusion", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "අයිස් විලයනයේ විශිෂ්ට ගුප්ත තාපය", en: "Specific Latent Heat of Fusion of Ice" },
  { num: 28, id: "p28-latent-heat-of-vaporization", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "වාෂ්පීකරණයේ විශිෂ්ට ගුප්ත තාපය", en: "Specific Latent Heat of Vaporization of Steam" },
  { num: 29, id: "p29-boyles-law", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "බොයිල්ගේ නියමය (වායු පීඩනය සහ පරිමාව)", en: "Boyle's Law Verification" },
  { num: 30, id: "p30-charles-law-expansion", unitSi: "04. තාප භෞතික විද්‍යාව", unitEn: "04. Thermal Physics", si: "චාල්ස්ගේ නියමය / වායු තාප ප්‍රසාරණය", en: "Thermal Expansion of Air at Constant Pressure" },
  { num: 31, id: "p31-ohms-law-vi-graph", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "ඕම්ගේ නියමය — I ට එරෙහිව V ප්‍රස්තාරය", en: "Ohm's Law & Resistance from V–I Graph" },
  { num: 32, id: "p32-resistivity-of-wire", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "කම්බියක ප්‍රතිරෝධකතාව (Resistivity)", en: "Resistivity of a Wire Using Metre Rule & Ammeter-Voltmeter" },
  { num: 33, id: "p33-metre-bridge-resistance", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "මීටර් සේතුවෙන් නොදන්නා ප්‍රතිරෝධය (X)", en: "Unknown Resistance Using Metre Bridge" },
  { num: 34, id: "p34-series-parallel-resistors", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "ප්‍රතිරෝධ ශ්‍රේණිගත සහ සමාන්තරගත සංයෝජන", en: "Series and Parallel Resistance Combinations" },
  { num: 35, id: "p35-internal-resistance-cell", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "කෝෂයක අභ්‍යන්තර ප්‍රතිරෝධය (r) සෙවීම", en: "Internal Resistance of a Cell" },
  { num: 36, id: "p36-potentiometer-compare-emf", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "විභවමානයෙන් කෝෂ දෙකක වි.ගා.බ. සැසඳීම", en: "Comparing EMFs Using a Potentiometer" },
  { num: 37, id: "p37-potentiometer-small-pd", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "විභවමානයෙන් කුඩා විභව අන්තරයක් මැනීම", en: "Measuring Small Potential Difference via Potentiometer" },
  { num: 38, id: "p38-thermocouple-emf", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "තාප විද්‍යුත් යුග්මයක (Thermocouple) වි.ගා.බ.", en: "Thermocouple EMF vs Temperature" },
  { num: 39, id: "p39-magnetic-field-neutral-points", unitSi: "05. විද්‍යුතය සහ චුම්භකත්වය", unitEn: "05. Electricity & Magnetism", si: "චුම්භක ක්ෂේත්‍ර රේඛා සහ උදාසීන ලක්ෂ්‍ය (Neutral Points)", en: "Magnetic Field Lines & Neutral Points of Bar Magnet" },
  { num: 40, id: "p40-pn-diode-iv-characteristics", unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "PN සන්ධි ඩයෝඩයක ඉදිරි සහ පසු නැඹුරු ලක්ෂණ", en: "PN Junction Diode Forward & Reverse I–V Characteristics" },
  { num: 41, id: "p41-ldr-thermistor-response", unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "LDR හෝ Thermistor ප්‍රතිරෝධ වෙනස නිරීක්ෂණය", en: "LDR / Thermistor Resistance Response" },
  { num: 42, id: "p42-logic-gates-truth-table", unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "තාර්කික ද්වාර (Logic Gates - AND, OR, NOT, NAND)", en: "Logic Gates Truth Table Verification" },
  { num: 43, id: "p43-transistor-switching", unitSi: "06. ඉලෙක්ට්‍රොනික විද්‍යාව සහ නූතන භෞතිකය", unitEn: "06. Electronics & Modern Physics", si: "Transistor Common-Emitter Switch / Amplifier", en: "Transistor Switching Characteristics" }
];

EXTRA_TOPICS_03_TO_43.forEach((item) => {
  PRACTICALS_43.push({
    num: item.num,
    id: item.id,
    labKey: item.id,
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
        "අදාළ practical file එක (`labs/...`) සම්පූර්ණ කරන තෙක් මෙහි ඇති උපකරණ සහ පියවර syllabus මඟපෙන්වීමක් ලෙස පමණක් භාවිත කරන්න."
      ],
      en: [
        "Misconception: Ignoring least count, zero error, or SI unit conversions.",
        "Full interactive 2D apparatus for this item is added via its dedicated file under labs/."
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
