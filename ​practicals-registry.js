const PRACTICALS = [
  {
    id: "vernier-caliper",
    unit: { si: "ඒකකය 01 · මිනුම් උපකරණ", en: "UNIT 01 · MEASUREMENT" },
    tabName: { si: "01. වර්නියර් කැලිපරය", en: "01. Vernier Caliper" },
    title: { si: "වර්නියර් කැලිපරය මඟින් මිනුම් ගැනීම", en: "Vernier Caliper Measurements" },
    aim: {
      si: "ප්‍රධාන පරිමාණය (MSR) සහ සමපාත වන වර්නියර් කොටස (VSD) භාවිතයෙන් වස්තුවක විෂ්කම්භය මැනීම (LC = 0.01 cm).",
      en: "Measure object diameter using Main Scale Reading (MSR) and coinciding Vernier Scale Division (VSD) (LC = 0.01 cm)."
    },
    apparatus: {
      si: "උපකරණය: වර්නියර් කැලිපරය (කුඩාතම මිනුම = 0.01 cm)",
      en: "APPARATUS: VERNIER CALIPER (LC = 0.01 cm)"
    },
    mode: {
      si: "ක්‍රමය: SLIDER හෝ CANVAS මත DRAG කරන්න",
      en: "MODE: SLIDER OR DRAG ON CANVAS"
    }
  },
  {
    id: "micrometer-screw-gauge",
    unit: { si: "ඒකකය 01 · මිනුම් උපකරණ", en: "UNIT 01 · MEASUREMENT" },
    tabName: { si: "02. මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය", en: "02. Micrometer Screw Gauge" },
    title: { si: "මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය මඟින් ඝනකම මැනීම", en: "Micrometer Screw Gauge Measurements" },
    aim: {
      si: "ප්‍රධාන පරිමාණය (0.5 mm කොටස්) සහ වෘත්තාකාර පරිමාණය (50 කොටස්, LC = 0.01 mm) මඟින් කම්බියක විෂ්කම්භය මැනීම.",
      en: "Measure wire diameter using Main Scale (0.5 mm pitch) and Thimble Scale (50 divisions, LC = 0.01 mm)."
    },
    apparatus: {
      si: "උපකරණය: මයික්‍රොමීටර ඉස්කුරුප්පු ආමානය (LC = 0.01 mm)",
      en: "APPARATUS: MICROMETER SCREW GAUGE (LC = 0.01 mm)"
    },
    mode: {
      si: "ක්‍රමය: THIMBLE SLIDER මඟින් ඉස්කුරුප්පුව කරකවන්න",
      en: "MODE: ROTATE THIMBLE VIA SLIDER"
    }
  },
  {
    id: "simple-pendulum",
    unit: { si: "ඒකකය 03 · දෝලන සහ තරංග", en: "UNIT 03 · OSCILLATIONS & WAVES" },
    tabName: { si: "03. සරල අවලම්බය (g)", en: "03. Simple Pendulum (g)" },
    title: { si: "සරල අවලම්බය මඟින් ගුරුත්වජ ත්වරණය (g) සෙවීම", en: "Determining g Using a Simple Pendulum" },
    aim: {
      si: "අවලම්බයේ දිග (l) වෙනස් කරමින් දෝලන 20 ක කාලය මැන ආවර්ත කාලය (T) සහ T² ගණනය කිරීම (T = 2π√(l/g)).",
      en: "Vary pendulum length (l), time 20 oscillations, and compute period T and T² using T = 2π√(l/g)."
    },
    apparatus: {
      si: "උපකරණය: සරල අවලම්බය, විරාම ඔරලෝසුව, මීටර් කෝදුව",
      en: "APPARATUS: SIMPLE PENDULUM, STOPWATCH, METRE RULE"
    },
    mode: {
      si: "ක්‍රමය: දිග (l) වෙනස් කර දෝලන නිරීක්ෂණය කරන්න",
      en: "MODE: ADJUST LENGTH (l) & OBSERVE OSCILLATION"
    }
  },
  {
    id: "sonometer",
    unit: { si: "ඒකකය 03 · දෝලන සහ තරංග", en: "UNIT 03 · OSCILLATIONS & WAVES" },
    tabName: { si: "04. සොනෝමීටරය", en: "04. Sonometer" },
    title: { si: "සොනෝමීටරය මඟින් සුසර කූරු සංඛ්‍යාතය සෙවීම", en: "Tuning Fork Frequency via Sonometer" },
    aim: {
      si: "අතුරු ආධාරක අතර දිග (l) වෙනස් කරමින් සුසර කූර සමඟ කම්බිය අනුනාද (Resonance) වන දිග සෙවීම (f = (1/2l)√(T/m)).",
      en: "Adjust bridge length (l) to locate fundamental resonance with the selected tuning fork (f = (1/2l)√(T/m))."
    },
    apparatus: {
      si: "උපකරණය: සොනෝමීටරය, සුසර කූරු, කඩදාසි ආරෝහකය",
      en: "APPARATUS: SONOMETER, TUNING FORKS, PAPER RIDER"
    },
    mode: {
      si: "ක්‍රමය: ආධාරක දිග (l) වෙනස් කර අනුනාදය සොයන්න",
      en: "MODE: ADJUST BRIDGE LENGTH (l) FOR RESONANCE"
    }
  },
  {
    id: "metre-bridge",
    unit: { si: "ඒකකය 04 · විද්‍යුතය සහ චුම්භකත්වය", en: "UNIT 04 · ELECTRICITY & MAGNETISM" },
    tabName: { si: "05. මීටර් සේතුව (Wheatstone)", en: "05. Metre Bridge" },
    title: { si: "මීටර් සේතුව මඟින් නොදන්නා ප්‍රතිරෝධය (X) සෙවීම", en: "Unknown Resistance (X) Using Metre Bridge" },
    aim: {
      si: "දන්නා ප්‍රතිරෝධය (R) සකස් කර ජොකිය චලනය කරමින් ගැල්වනෝමීටරයේ ශුන්‍ය උත්ක්‍රම ලක්ෂ්‍යය (l₁) ලබා ගැනීම (X = R · l₁ / (100 - l₁)).",
      en: "Set known resistance (R) and slide jockey to find galvanometer null point (l₁) where X = R · l₁ / (100 - l₁)."
    },
    apparatus: {
      si: "උපකරණය: 100 cm මීටර් සේතුව, ගැල්වනෝමීටරය, ප්‍රතිරෝධ පෙට්ටිය",
      en: "APPARATUS: 100 cm METRE BRIDGE, GALVANOMETER, RESISTANCE BOX"
    },
    mode: {
      si: "ක්‍රමය: ජොකිය (Jockey) චලනය කර ශුන්‍ය ලක්ෂ්‍යය සොයන්න",
      en: "MODE: SLIDE JOCKEY TO FIND NULL DEFLECTION"
    }
  }
];
