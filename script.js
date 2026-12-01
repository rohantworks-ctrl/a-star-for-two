(function () {
  'use strict';

  /* ============================================
     A STAR FOR TWO — Celestial Engine
     ============================================ */

  const COL = {
    bg:        '#0D0518',
    bgDeep:    '#070210',
    gold:      '#E8C58B',
    starlight: '#FFF0D5',
    lavender:  '#B9A4CB',
    purple:    '#2A1542',
    blueWhite: '#DCEBFF',
    warmAmber: '#FFD29D',
  };

  const D2R = Math.PI / 180;
  const OBLIQUITY = 23.4393 * D2R;

  // ── J2000 Star Catalog ───────────────────────
  // { n: name, ra: hours, dec: degrees, mag: apparentMag, c: constellation, t?: spectralTint }
  const CAT = [
    // — Leo (0–11) —
    { n: 'Regulus',      ra: 10.1395, dec:  11.9672, mag:  1.36, c: 'Leo', t: 'blue' },   // 0
    { n: 'Denebola',     ra: 11.8177, dec:  14.5721, mag:  2.14, c: 'Leo', t: 'white' },  // 1
    { n: 'Algieba',      ra: 10.3329, dec:  19.8415, mag:  2.01, c: 'Leo', t: 'gold' },   // 2
    { n: 'Zosma',        ra: 11.2351, dec:  20.5237, mag:  2.56, c: 'Leo', t: 'white' },  // 3
    { n: 'Chertan',      ra: 11.2373, dec:  15.4296, mag:  3.34, c: 'Leo', t: 'white' },  // 4
    { n: 'Adhafera',     ra: 10.2782, dec:  23.4173, mag:  3.44, c: 'Leo', t: 'white' },  // 5
    { n: 'Rasalas',      ra:  9.8794, dec:  26.0070, mag:  3.88, c: 'Leo', t: 'gold' },   // 6
    { n: 'Alterf',       ra:  9.5283, dec:  22.9679, mag:  4.31, c: 'Leo', t: 'gold' },   // 7
    { n: 'η Leo',        ra: 10.1223, dec:  16.7627, mag:  3.52, c: 'Leo', t: 'white' },  // 8
    { n: 'ε Leo',        ra:  9.7642, dec:  23.7743, mag:  2.98, c: 'Leo', t: 'gold' },   // 9
    { n: 'ο Leo',        ra:  9.6869, dec:   9.8923, mag:  3.52, c: 'Leo', t: 'white' },  // 10
    { n: 'ρ Leo',        ra: 10.5467, dec:   9.3066, mag:  3.85, c: 'Leo', t: 'blue' },   // 11

    // — Cancer (12–15) —
    { n: 'Al Tarf',      ra:  8.2752, dec:   9.1855, mag:  3.52, c: 'Cancer', t: 'gold' },  // 12
    { n: 'Acubens',      ra:  8.9748, dec:  11.8577, mag:  4.25, c: 'Cancer', t: 'white' }, // 13
    { n: 'δ Cnc',        ra:  8.7448, dec:  18.1543, mag:  3.94, c: 'Cancer', t: 'gold' },  // 14
    { n: 'γ Cnc',        ra:  8.7219, dec:  21.4685, mag:  4.66, c: 'Cancer', t: 'white' }, // 15

    // — Virgo (16–21) —
    { n: 'Spica',        ra: 13.4199, dec: -11.1613, mag:  0.97, c: 'Virgo', t: 'blue' },   // 16
    { n: 'Zavijava',     ra: 11.8449, dec:   1.7647, mag:  3.60, c: 'Virgo', t: 'white' },  // 17
    { n: 'Porrima',      ra: 12.6943, dec:  -1.4494, mag:  2.74, c: 'Virgo', t: 'white' },  // 18
    { n: 'Vindemiatrix', ra: 13.0363, dec:  10.9591, mag:  2.83, c: 'Virgo', t: 'gold' },   // 19
    { n: 'Auva',         ra: 12.9267, dec:   3.3975, mag:  3.38, c: 'Virgo', t: 'warm' },   // 20
    { n: 'Heze',         ra: 13.5782, dec:  -0.5958, mag:  3.37, c: 'Virgo', t: 'white' },  // 21

    // — Hydra (22) —
    { n: 'Alphard',      ra:  9.4598, dec:  -8.6586, mag:  1.98, c: 'Hydra', t: 'warm' },   // 22

    // — Gemini (23–28) —
    { n: 'Pollux',       ra:  7.7553, dec:  28.0262, mag:  1.14, c: 'Gemini', t: 'gold' },  // 23
    { n: 'Castor',       ra:  7.5767, dec:  31.8883, mag:  1.58, c: 'Gemini', t: 'white' }, // 24
    { n: 'Alhena',       ra:  6.6285, dec:  16.3993, mag:  1.93, c: 'Gemini', t: 'white' }, // 25
    { n: 'Mebsuta',      ra:  6.7322, dec:  25.1311, mag:  2.98, c: 'Gemini', t: 'gold' },  // 26
    { n: 'Tejat',        ra:  6.3827, dec:  22.5136, mag:  2.88, c: 'Gemini', t: 'warm' },  // 27
    { n: 'Propus',       ra:  6.2477, dec:  22.5068, mag:  3.28, c: 'Gemini', t: 'warm' },  // 28

    // — Orion (29–36) —
    { n: 'Betelgeuse',   ra:  5.9195, dec:   7.4071, mag:  0.42, c: 'Orion', t: 'warm' },   // 29
    { n: 'Rigel',        ra:  5.2423, dec:  -8.2016, mag:  0.13, c: 'Orion', t: 'blue' },   // 30
    { n: 'Bellatrix',    ra:  5.4189, dec:   6.3497, mag:  1.64, c: 'Orion', t: 'blue' },   // 31
    { n: 'Mintaka',      ra:  5.5334, dec:  -0.2991, mag:  2.23, c: 'Orion', t: 'blue' },   // 32
    { n: 'Alnilam',      ra:  5.6036, dec:  -1.2019, mag:  1.69, c: 'Orion', t: 'blue' },   // 33
    { n: 'Alnitak',      ra:  5.6793, dec:  -1.9426, mag:  1.77, c: 'Orion', t: 'blue' },   // 34
    { n: 'Saiph',        ra:  5.7959, dec:  -9.6696, mag:  2.09, c: 'Orion', t: 'blue' },   // 35
    { n: 'Meissa',       ra:  5.5856, dec:   9.9342, mag:  3.54, c: 'Orion', t: 'blue' },   // 36

    // — Canis Major (37–43) —
    { n: 'Sirius',       ra:  6.75248,dec: -16.71612,mag: -1.44, c: 'CanisMajor', t: 'blue' }, // 37
    { n: 'Mirzam',       ra:  6.3783, dec: -17.9559, mag:  1.98, c: 'CanisMajor', t: 'blue' }, // 38
    { n: 'Wezen',        ra:  7.1399, dec: -26.3932, mag:  1.84, c: 'CanisMajor', t: 'gold' }, // 39
    { n: 'Aludra',       ra:  7.4016, dec: -29.3031, mag:  2.45, c: 'CanisMajor', t: 'blue' }, // 40
    { n: 'Adhara',       ra:  6.9771, dec: -28.9721, mag:  1.50, c: 'CanisMajor', t: 'blue' }, // 41
    { n: 'Furud',        ra:  6.3389, dec: -30.0634, mag:  3.02, c: 'CanisMajor', t: 'blue' }, // 42
    { n: 'Muliphein',    ra:  7.0626, dec: -15.6333, mag:  4.12, c: 'CanisMajor', t: 'blue' }, // 43

    // — Canis Minor (44–45) —
    { n: 'Procyon',      ra:  7.6550, dec:   5.2250, mag:  0.34, c: 'CanisMinor', t: 'white' }, // 44
    { n: 'Gomeisa',      ra:  7.4525, dec:   8.2893, mag:  2.90, c: 'CanisMinor', t: 'blue' },  // 45

    // — Taurus (46–49) —
    { n: 'Aldebaran',    ra:  4.5987, dec:  16.5093, mag:  0.86, c: 'Taurus', t: 'warm' },  // 46
    { n: 'Elnath',       ra:  5.4382, dec:  28.6075, mag:  1.65, c: 'Taurus', t: 'blue' },  // 47
    { n: 'Alcyone',      ra:  3.7914, dec:  24.1051, mag:  2.87, c: 'Taurus', t: 'blue' },  // 48
    { n: 'ζ Tau',        ra:  5.6274, dec:  21.1425, mag:  3.03, c: 'Taurus', t: 'blue' },  // 49

    // — Lepus (50–51) —
    { n: 'Arneb',        ra:  5.5455, dec: -17.8223, mag:  2.58, c: 'Lepus', t: 'white' },  // 50
    { n: 'Nihal',        ra:  5.4708, dec: -20.7594, mag:  2.84, c: 'Lepus', t: 'gold' },   // 51

    // — Auriga (52–53) —
    { n: 'Capella',      ra:  5.2782, dec:  45.9980, mag:  0.08, c: 'Auriga', t: 'gold' },  // 52
    { n: 'Menkalinan',   ra:  5.9921, dec:  44.9475, mag:  1.90, c: 'Auriga', t: 'white' }, // 53

    // — Ursa Major (54–60) —
    { n: 'Dubhe',        ra: 11.0621, dec:  61.7511, mag:  1.79, c: 'UrsaMajor', t: 'gold' },  // 54
    { n: 'Merak',        ra: 11.0307, dec:  56.3825, mag:  2.37, c: 'UrsaMajor', t: 'white' }, // 55
    { n: 'Phecda',       ra: 11.8972, dec:  53.6947, mag:  2.44, c: 'UrsaMajor', t: 'white' }, // 56
    { n: 'Megrez',       ra: 12.2571, dec:  57.0325, mag:  3.31, c: 'UrsaMajor', t: 'white' }, // 57
    { n: 'Alioth',       ra: 12.9005, dec:  55.9597, mag:  1.77, c: 'UrsaMajor', t: 'white' }, // 58
    { n: 'Mizar',        ra: 13.3988, dec:  54.9253, mag:  2.27, c: 'UrsaMajor', t: 'white' }, // 59
    { n: 'Alkaid',       ra: 13.7923, dec:  49.3133, mag:  1.86, c: 'UrsaMajor', t: 'blue' },  // 60

    // — Other bright sky landmarks (61–62) —
    { n: 'Naos',         ra:  8.0598, dec: -40.0033, mag:  2.25, c: 'Puppis', t: 'blue' },   // 61
    { n: 'Phact',        ra:  5.6608, dec: -34.0742, mag:  2.64, c: 'Columba', t: 'blue' },  // 62

    // — Capricornus (63–69) — for 28 March 2022 Moon —
    { n: 'Algedi',       ra: 20.3009, dec: -12.5450, mag:  3.58, c: 'Capricornus', t: 'gold' },  // 63
    { n: 'Dabih',        ra: 20.3502, dec: -14.7814, mag:  3.05, c: 'Capricornus', t: 'gold' },  // 64
    { n: 'θ Cap',        ra: 21.0991, dec: -17.2328, mag:  4.08, c: 'Capricornus', t: 'white' }, // 65
    { n: 'Nashira',      ra: 21.6681, dec: -16.6622, mag:  3.69, c: 'Capricornus', t: 'white' }, // 66
    { n: 'Deneb Algedi', ra: 21.7840, dec: -16.1267, mag:  2.85, c: 'Capricornus', t: 'white' }, // 67
    { n: 'ζ Cap',        ra: 21.4444, dec: -22.4114, mag:  3.77, c: 'Capricornus', t: 'gold' },  // 68
    { n: 'ψ Cap',        ra: 20.7683, dec: -25.2706, mag:  4.13, c: 'Capricornus', t: 'white' }, // 69
  ];

  // ── Constellations ───────────────────────────
  const CONS = {
    Leo: {
      lines: [[9,6],[6,5],[5,2],[2,8],[8,0],[2,3],[3,1],[3,4],[4,0],[6,7]],
      lra: 10.65, ldec: 22.8, label: 'LEO',
    },
    Cancer: {
      lines: [[12,13],[13,14],[14,15]],
      lra: 8.65, ldec: 24.5, label: 'CANCER',
    },
    Virgo: {
      lines: [[17,18],[18,20],[20,19],[20,21],[18,16],[21,16]],
      lra: 12.85, ldec: -6.5, label: 'VIRGO',
    },
    UrsaMajor: {
      lines: [[54,55],[55,56],[56,57],[57,54],[57,58],[58,59],[59,60]],
      lra: 12.2, ldec: 60.0, label: 'URSA MAJOR',
    },
    Orion: {
      lines: [[29,36],[36,31],[29,31],[29,34],[31,32],[32,33],[33,34],[32,30],[34,35],[30,35]],
      lra: 5.58, ldec: 13.2, label: 'ORION',
    },
    CanisMajor: {
      lines: [[37,38],[37,43],[37,39],[39,40],[39,41],[41,42],[38,42]],
      lra: 6.82, ldec: -32.2, label: 'CANIS MAJOR',
    },
    CanisMinor: {
      lines: [[44,45]],
      lra: 7.58, ldec: 11.2, label: 'CANIS MINOR',
    },
    Gemini: {
      lines: [[24,23],[23,25],[24,26],[26,27],[27,28]],
      lra: 7.1, ldec: 33.8, label: 'GEMINI',
    },
    Taurus: {
      lines: [[46,47],[46,49]],
      lra: 4.8, ldec: 21.8, label: 'TAURUS',
    },
    Auriga: {
      lines: [[52,53],[53,47],[52,47]],
      lra: 5.55, ldec: 42.5, label: 'AURIGA',
    },
    Lepus: {
      lines: [[50,51]],
      lra: 5.52, ldec: -23.0, label: 'LEPUS',
    },
    Capricornus: {
      lines: [[63,64],[64,65],[65,66],[66,67],[67,68],[68,69],[69,64]],
      lra: 21.05, ldec: -10.5, label: 'CAPRICORNUS',
    },
  };

  // ── Chapter Configurations ───────────────────
  // Moon positions verified against JPL DE421 ephemeris
  const VIEWS = {
    ch2: {
      cra: 9.6, cdec: 11.0, fov: 62,
      minFov: 16, maxFov: 95,
      cons: ['Leo', 'Cancer', 'Virgo', 'UrsaMajor'],
      highlight: ['Leo'],
      labelStars: ['Leo'],
      showEcliptic: true,
      moon: {
        ra: 9.03, dec: 21.85,
        illum: 0.70, sunPA: 105,
        label: 'MOON · WANING GIBBOUS',
      },
    },
    ch3: {
      cra: 10.1, cdec: 9.0, fov: 64,
      minFov: 16, maxFov: 95,
      cons: ['Leo', 'Cancer', 'Virgo', 'UrsaMajor'],
      highlight: ['Leo'],
      labelStars: ['Leo', 'Virgo'],
      showEcliptic: true,
      prevMoon: { ra: 9.03, dec: 21.85, label: '25 NOV' },
      moon: {
        ra: 10.61, dec: 14.47,
        illum: 0.50, sunPA: 112,
        label: 'MOON · LAST QUARTER',
      },
    },
    ch4: {
      cra: 5.75, cdec: -11.5, fov: 78,
      minFov: 22, maxFov: 100,
      cons: ['Orion', 'CanisMajor', 'CanisMinor', 'Gemini', 'Taurus', 'Auriga', 'Lepus', 'Capricornus'],
      highlight: ['Orion', 'CanisMajor'],
      labelStars: ['Orion', 'Capricornus'],
      showEcliptic: true,
      // Real 28 March 2022 Moon in Capricornus (set below Pune's horizon at 19:00 IST)
      moon: {
        ra: 21.68, dec: -19.34,
        illum: 0.16, sunPA: 66,
        label: 'MOON · WANING CRESCENT (16%)',
      },
      // Preserve surprise: Sirius must never be highlighted, named, or centered in Ch4
      skipHighlight: ['Sirius'],
      skipLabels: ['Sirius', 'Mintaka', 'Alnitak'],
      showMilkyWay: true,
    },
  };

  // Constellation symbolism & narrative significance for Ruchi & Prabhat
  const CON_LORE = {
    ch2: {
      Leo: {
        title: 'Leo · The Lion',
        represents: 'Fearless warmth, generosity, and radiant spirit.',
        road: 'Blessed Ruchi’s arrival with quiet strength—the light destined to brighten both their worlds.',
        focus: { ra: 9.6, dec: 11.0, fov: 62 },
        hl: ['Leo'],
      },
      Cancer: {
        title: 'Cancer · The Hearth',
        represents: 'Tenderness, emotional depth, and a sheltering home.',
        road: 'Resting beside the Waning Gibbous Moon, Cancer gave Ruchi the nurturing heart of a lifelong home.',
        focus: { ra: 8.9, dec: 13.0, fov: 56 },
        hl: ['Cancer', 'Leo'],
      },
      UrsaMajor: {
        title: 'Ursa Major · The Compass',
        represents: 'Unwavering direction, protection, and an eternal north.',
        road: 'Arcing high above Leo, it quietly set the true bearing that kept their paths aligned.',
        focus: { ra: 11.2, dec: 35.0, fov: 72 },
        hl: ['UrsaMajor', 'Leo'],
      },
      Virgo: {
        title: 'Virgo · The Promise Ahead',
        represents: 'Grace, patience, and quiet renewal.',
        road: 'Waiting just eastward of Ruchi’s sky, Virgo held space for the destiny arriving two days later.',
        focus: { ra: 11.5, dec: 4.0, fov: 66 },
        hl: ['Virgo', 'Leo'],
      },
    },
    ch3: {
      Leo: {
        title: 'Leo · The Lion’s Heart',
        represents: 'Steady resolve and wholehearted devotion.',
        road: 'Born beneath the exact arc Ruchi entered under, Prabhat carried the calm strength to meet her warmth.',
        focus: { ra: 10.1, dec: 9.0, fov: 64 },
        hl: ['Leo'],
      },
      Virgo: {
        title: 'Virgo · The Eastward Bridge',
        represents: 'Balance, mindfulness, and patient harmony.',
        road: 'Drawing the Last Quarter Moon eastward from Ruchi’s sky, Virgo wove their two birth nights into one road.',
        focus: { ra: 11.6, dec: 3.5, fov: 66 },
        hl: ['Virgo', 'Leo'],
      },
      Cancer: {
        title: 'Cancer · The Shared Origin',
        represents: 'Loyalty and protective care.',
        road: 'Looking back to 25 November’s ghost Moon, Cancer linked their November beginnings across 48 cosmic hours.',
        focus: { ra: 9.3, dec: 14.0, fov: 58 },
        hl: ['Cancer', 'Leo'],
      },
      UrsaMajor: {
        title: 'Ursa Major · The Watchful Guide',
        represents: 'Constancy across every changing season.',
        road: 'Standing faithfully over both birth dates, it guarded their parallel timelines until Pune brought them together.',
        focus: { ra: 11.3, dec: 34.0, fov: 74 },
        hl: ['UrsaMajor', 'Leo'],
      },
    },
    ch4: {
      Orion: {
        title: 'Orion · The Guardian',
        represents: 'Courage, protection, and standing watch through the night.',
        road: 'Towering above Pune at 19:00 IST, Orion marked the evening Ruchi & Prabhat chose forever.',
        focus: { ra: 5.75, dec: -11.5, fov: 78 },
        hl: ['Orion', 'CanisMajor'],
      },
      CanisMajor: {
        title: 'Canis Major · The Faithful',
        represents: 'Unwavering loyalty and walking side by side.',
        road: 'Following faithfully beside Orion, the Great Dog sealed their promise of lifelong companionship—holding a luminous surprise for the next chapter.',
        focus: { ra: 5.75, dec: -11.5, fov: 78 },
        hl: ['CanisMajor', 'Orion'],
      },
      Taurus: {
        title: 'Taurus & Gemini · Grounded & Twin Souls',
        represents: 'Enduring strength (Taurus) and inseparable twin harmony (Gemini).',
        road: 'Framing Orion overhead, Taurus anchored their vow in resilience while Gemini mirrored two distinct hearts moving as one.',
        focus: { ra: 6.0, dec: 14.0, fov: 74 },
        hl: ['Taurus', 'Gemini', 'Orion'],
      },
      Capricornus: {
        title: 'Capricornus · 28 Mar Moon (16%)',
        represents: 'Patient endurance and ascending every peak together.',
        road: 'Cradling the 16% Waning Crescent Moon on 28 March 2022 (already set below Pune’s horizon at 19:00 IST), Capricornus gently closed old chapters for a shared dawn.',
        focus: { ra: 20.95, dec: -23.0, fov: 56 },
        hl: ['Capricornus'],
      },
    },
  };

  const SIRIUS_RA  = 6.75248;  // 06h 45m 08.92s
  const SIRIUS_DEC = -16.71612; // -16° 42' 58.02"

  // ── Procedural Star Fields ───────────────────
  function seededRNG(seed) {
    let s = seed | 0;
    return function () {
      s = (s * 1664525 + 1013904223) & 0x7FFFFFFF;
      return s / 0x7FFFFFFF;
    };
  }

  function generateFieldStars(count, seed) {
    const rng = seededRNG(seed);
    const stars = [];
    for (let i = 0; i < count; i++) {
      const u = rng();
      const v = rng();
      stars.push({
        ra:  u * 24,
        dec: Math.asin(2 * v - 1) * 180 / Math.PI,
        mag: 2.9 + rng() * 3.8,
        t:   rng() < 0.14 ? 'blue' : (rng() < 0.12 ? 'gold' : 'white'),
      });
    }
    return stars;
  }

  function generateDeepField(cra, cdec, radiusDeg, count, seed) {
    const rng = seededRNG(seed);
    const stars = [];
    for (let i = 0; i < count; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = Math.sqrt(rng()) * radiusDeg;
      const dDec = rad * Math.sin(ang);
      const dRa  = (rad * Math.cos(ang)) / (15 * Math.cos(cdec * D2R));
      stars.push({
        ra:  (cra + dRa + 24) % 24,
        dec: cdec + dDec,
        mag: 2.6 + rng() * 3.6,
        t:   rng() < 0.25 ? 'blue' : (rng() < 0.15 ? 'gold' : 'white'),
      });
    }
    return stars;
  }

  // Winter Milky Way clouds along galactic plane (~RA 5.0h..7.6h, Dec +40°..-30°)
  function generateMilkyWayNodes() {
    const rng = seededRNG(2022);
    const nodes = [];
    for (let i = 0; i < 36; i++) {
      const frac = i / 35;
      const dec = 38 - frac * 72 + (rng() - 0.5) * 9;
      const ra  = 5.25 + frac * 2.3 + (rng() - 0.5) * 0.65;
      nodes.push({
        ra,
        dec,
        radiusDeg: 7 + rng() * 9,
        alpha: 0.024 + rng() * 0.025,
        hue: rng() < 0.4 ? 'lavender' : 'purple',
      });
    }
    return nodes;
  }

  const FIELD     = generateFieldStars(2200, 42);
  const DEEP      = generateDeepField(SIRIUS_RA, SIRIUS_DEC, 6.5, 950, 7777);
  const MILKY_WAY = generateMilkyWayNodes();
  const ALL       = CAT.concat(FIELD);
  const ALL_DEEP  = ALL.concat(DEEP);

  // Pre-generated barred spiral Milky Way particles for Ch5 cosmic flight
  function generateGalaxyParticles(count) {
    const rng = seededRNG(2026);
    const pts = [];
    for (let i = 0; i < count; i++) {
      const isCore = i < count * 0.22;
      if (isCore) {
        const ang = rng() * Math.PI * 2;
        const rad = Math.pow(rng(), 1.6) * 0.22;
        pts.push({
          x: Math.cos(ang) * rad * 1.4,
          y: Math.sin(ang) * rad * 0.85,
          z: (rng() - 0.5) * 0.06,
          r: 0.7 + rng() * 1.6,
          col: rng() < 0.7 ? COL.gold : COL.starlight,
          a: 0.35 + rng() * 0.55,
        });
      } else {
        const arm = i % 2;
        const dist = 0.08 + Math.pow(rng(), 0.75) * 0.92;
        const twist = dist * 4.2 + arm * Math.PI + (rng() - 0.5) * (0.48 + dist * 0.45);
        const jitter = (rng() - 0.5) * 0.09;
        pts.push({
          x: Math.cos(twist) * dist + jitter,
          y: Math.sin(twist) * dist + jitter,
          z: (rng() - 0.5) * 0.04 * (1 - dist * 0.6),
          r: 0.55 + rng() * 1.45,
          col: rng() < 0.32 ? COL.gold : (rng() < 0.55 ? COL.lavender : COL.starlight),
          a: (0.2 + rng() * 0.65) * (1.05 - dist * 0.55),
        });
      }
    }
    return pts;
  }

  const GALAXY_PTS = generateGalaxyParticles(1100);

  // ── Stereographic Projection ─────────────────
  // Conformal celestial projection: preserves constellation geometry across any zoom
  function project(raH, decD, cRaH, cDecD, fov, w, h) {
    const ra  = raH   * 15 * D2R;
    const dec = decD  * D2R;
    const ra0 = cRaH  * 15 * D2R;
    const dc0 = cDecD * D2R;

    const dRA  = ra - ra0;
    const sinD = Math.sin(dec);
    const cosD = Math.cos(dec);
    const sin0 = Math.sin(dc0);
    const cos0 = Math.cos(dc0);
    const cosR = Math.cos(dRA);

    const cosC = sin0 * sinD + cos0 * cosD * cosR;
    if (cosC < -0.15) return null;

    const k = 2 / (1 + Math.max(cosC, -0.14));
    const x = k * cosD * Math.sin(dRA);
    const y = k * (cos0 * sinD - sin0 * cosD * cosR);

    const scale = Math.min(w, h) / (4 * Math.tan(fov * 0.25 * D2R));
    const px = w * 0.5 - x * scale; // East (+RA) is left on sky charts
    const py = h * 0.5 - y * scale; // North (+Dec) is up

    if (px < -240 || px > w + 240 || py < -240 || py > h + 240) return null;
    return { x: px, y: py, scale };
  }

  // ── Helpers & Colors ─────────────────────────
  function rgba(hex, a) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a))})`;
  }

  function starColorHex(tint, highlighted) {
    if (highlighted) return COL.gold;
    if (tint === 'blue') return COL.blueWhite;
    if (tint === 'warm') return COL.warmAmber;
    if (tint === 'gold') return COL.gold;
    return COL.starlight;
  }

  function starRadius(mag) {
    return Math.max(0.55, 3.6 - mag * 0.48);
  }

  function drawStar(ctx, x, y, mag, tint, highlighted, twinkle) {
    const r  = starRadius(mag);
    const br = Math.max(0.24, Math.min(1, 1 - (mag + 1.5) / 8.2));
    const a  = br * (twinkle != null ? twinkle : 1);
    const hex = starColorHex(tint, highlighted);

    if (mag < 2.1) {
      const gr = r * (mag < 0 ? 7.5 : 4.8);
      const g  = ctx.createRadialGradient(x, y, 0, x, y, gr);
      g.addColorStop(0, rgba(hex, a * 0.36));
      g.addColorStop(1, rgba(hex, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, gr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = rgba(hex, highlighted ? Math.max(0.88, a) : a);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw Moon in exact RA/Dec coordinates with accurate illumination & Sun position angle
  function drawMoon(ctx, cx, cy, r, illum, sunPA) {
    // Corona glow
    const halo = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 3.8);
    halo.addColorStop(0, 'rgba(255, 240, 213, 0.16)');
    halo.addColorStop(0.45, 'rgba(232, 197, 139, 0.06)');
    halo.addColorStop(1, 'rgba(255, 240, 213, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    // Rotate so +X points toward the Sun (PA=0 North=up/-Y, PA=90 East=left/-X on sky chart)
    const sunScreenAngle = (-90 - sunPA) * D2R;
    ctx.rotate(sunScreenAngle);

    // Clip to Moon disc
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.clip();

    // Base dark earthshine disc
    ctx.fillStyle = '#181028';
    ctx.fillRect(-r, -r, r * 2, r * 2);

    // Subtle illuminated surface
    const litGrad = ctx.createRadialGradient(r * 0.25, -r * 0.15, r * 0.08, 0, 0, r);
    litGrad.addColorStop(0, '#FFFFF2');
    litGrad.addColorStop(0.65, '#FFF0D5');
    litGrad.addColorStop(1, '#DFCBA0');

    // Illuminated lune: sunlit hemisphere is +X (angles -PI/2 to +PI/2)
    // When illum > 0.5 (gibbous), terminator arcs clockwise through (-termRx, 0)
    // When illum < 0.5 (crescent), terminator arcs counter-clockwise through (+termRx, 0)
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    const termRx = Math.abs(2 * illum - 1) * r;
    const anticlockwise = illum < 0.5;
    if (termRx < 0.5) {
      ctx.closePath();
    } else {
      ctx.ellipse(0, 0, termRx, r, 0, Math.PI / 2, -Math.PI / 2, anticlockwise);
    }
    ctx.fillStyle = litGrad;
    ctx.fill();

    // Subtle lunar maria patches for depth
    ctx.fillStyle = 'rgba(130, 112, 96, 0.14)';
    ctx.beginPath();
    ctx.ellipse(r * 0.18, -r * 0.22, r * 0.32, r * 0.2, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.05, r * 0.25, r * 0.24, r * 0.16, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Subtle rim highlight
    ctx.strokeStyle = 'rgba(255, 240, 213, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, r - 0.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  // ── Graticule, Ecliptic & Milky Way ──────────
  function drawCelestialGrid(ctx, cra, cdec, fov, w, h) {
    ctx.save();
    ctx.strokeStyle = rgba(COL.lavender, 0.055);
    ctx.lineWidth = 0.7;

    // Declination parallels
    for (let dec = -60; dec <= 60; dec += 15) {
      ctx.beginPath();
      let started = false;
      for (let ra = 0; ra <= 24; ra += 0.4) {
        const p = project(ra, dec, cra, cdec, fov, w, h);
        if (p) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }

    // Right Ascension meridians
    for (let ra = 0; ra < 24; ra += 1) {
      ctx.beginPath();
      let started = false;
      for (let dec = -75; dec <= 75; dec += 3) {
        const p = project(ra, dec, cra, cdec, fov, w, h);
        if (p) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawEcliptic(ctx, cra, cdec, fov, w, h) {
    ctx.save();
    ctx.strokeStyle = rgba(COL.gold, 0.14);
    ctx.lineWidth = 0.9;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    let started = false;
    for (let lon = 0; lon <= 360; lon += 2) {
      const l = lon * D2R;
      const dec = Math.asin(Math.sin(OBLIQUITY) * Math.sin(l)) / D2R;
      const raRad = Math.atan2(Math.sin(l) * Math.cos(OBLIQUITY), Math.cos(l));
      const ra = ((raRad / D2R / 15) + 24) % 24;
      const p = project(ra, dec, cra, cdec, fov, w, h);
      if (p) {
        if (!started) { ctx.moveTo(p.x, p.y); started = true; }
        else ctx.lineTo(p.x, p.y);
      } else {
        started = false;
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawMilkyWay(ctx, cra, cdec, fov, w, h) {
    const scale = Math.min(w, h) / (4 * Math.tan(fov * 0.25 * D2R));
    for (let i = 0; i < MILKY_WAY.length; i++) {
      const node = MILKY_WAY[i];
      const p = project(node.ra, node.dec, cra, cdec, fov, w, h);
      if (!p) continue;
      const pxR = node.radiusDeg * D2R * scale * 2;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, pxR);
      const baseHex = node.hue === 'lavender' ? COL.lavender : COL.purple;
      g.addColorStop(0, rgba(baseHex, node.alpha));
      g.addColorStop(1, rgba(baseHex, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, pxR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ── Sky Map Renderer ─────────────────────────
  function renderSkyMap(canvas, view, cam, time, enterTime) {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;

    // Smooth circular RA & Dec/FOV damping
    const dRa = ((cam.targetRa - cam.ra + 36) % 24) - 12;
    cam.ra   = ((cam.ra + dRa * 0.14) % 24 + 24) % 24;
    cam.dec += (cam.targetDec - cam.dec) * 0.14;
    cam.fov += (cam.targetFov - cam.fov) * 0.14;

    const cra  = cam.ra;
    const cdec = cam.dec;
    const fov  = cam.fov;
    const activeHL = cam.activeHL || view.highlight;

    const chapterAge = enterTime != null ? Math.max(0, time - enterTime) : 10;
    const rawDraw = Math.max(0, Math.min(1, (chapterAge - 0.3) / 2.3));
    const drawProg = 1 - Math.pow(1 - rawDraw, 3); // smooth cubic ease-out

    // Background fill
    ctx.fillStyle = COL.bgDeep;
    ctx.fillRect(0, 0, w, h);

    // Subtle cosmic vignette
    const vig = ctx.createRadialGradient(
      w / 2, h / 2, Math.min(w, h) * 0.22,
      w / 2, h / 2, Math.max(w, h) * 0.78
    );
    vig.addColorStop(0, 'rgba(20, 9, 36, 0.28)');
    vig.addColorStop(1, 'rgba(4, 1, 10, 0.72)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // Celestial Milky Way band (in Ch4)
    if (view.showMilkyWay) {
      drawMilkyWay(ctx, cra, cdec, fov, w, h);
    }

    // Celestial RA/Dec graticule
    drawCelestialGrid(ctx, cra, cdec, fov, w, h);

    // Ecliptic path (in Ch2 & Ch3)
    if (view.showEcliptic) {
      drawEcliptic(ctx, cra, cdec, fov, w, h);
    }

    // Background field stars
    for (let i = 0; i < FIELD.length; i++) {
      const s = FIELD[i];
      const p = project(s.ra, s.dec, cra, cdec, fov, w, h);
      if (!p) continue;
      const tw = 0.55 + 0.45 * Math.sin(time * 2.2 + i * 0.73);
      drawStar(ctx, p.x, p.y, s.mag, s.t, false, tw);
    }

    // Progressive constellation lines & labels (locked in RA/Dec coordinate space)
    if (view.cons) {
      for (let ci = 0; ci < view.cons.length; ci++) {
        const key = view.cons[ci];
        const con = CONS[key];
        if (!con) continue;
        const hl = activeHL && activeHL.indexOf(key) !== -1;
        const segCount = con.lines.length;
        const segFloat = drawProg * segCount;

        ctx.save();
        ctx.strokeStyle = hl ? rgba(COL.gold, 0.36) : rgba(COL.lavender, 0.16);
        ctx.lineWidth   = hl ? 1.2 : 0.7;
        ctx.setLineDash(hl ? [6, 5] : [3, 6]);

        for (let li = 0; li < segCount; li++) {
          const segFrac = Math.max(0, Math.min(1, segFloat - li));
          if (segFrac <= 0) continue;

          const pair = con.lines[li];
          const pa = project(CAT[pair[0]].ra, CAT[pair[0]].dec, cra, cdec, fov, w, h);
          const pb = project(CAT[pair[1]].ra, CAT[pair[1]].dec, cra, cdec, fov, w, h);
          if (pa && pb) {
            const ex = pa.x + (pb.x - pa.x) * segFrac;
            const ey = pa.y + (pb.y - pa.y) * segFrac;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(ex, ey);
            ctx.stroke();

            // Subtle starlight spark at active drawing tip for highlighted constellations
            if (hl && segFrac < 0.99) {
              const tipGlow = ctx.createRadialGradient(ex, ey, 0, ex, ey, 9);
              tipGlow.addColorStop(0, rgba(COL.starlight, 0.85));
              tipGlow.addColorStop(0.5, rgba(COL.gold, 0.35));
              tipGlow.addColorStop(1, rgba(COL.gold, 0));
              ctx.fillStyle = tipGlow;
              ctx.beginPath();
              ctx.arc(ex, ey, 9, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.restore();

        const labelAlpha = Math.max(0, Math.min(1, (drawProg - 0.45) / 0.55));
        const lp = project(con.lra, con.ldec, cra, cdec, fov, w, h);
        if (lp && labelAlpha > 0.01) {
          ctx.font = hl ? '500 11px "IBM Plex Mono", monospace' : '400 10px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = hl ? rgba(COL.gold, 0.68 * labelAlpha) : rgba(COL.lavender, 0.34 * labelAlpha);
          ctx.fillText(con.label || key.toUpperCase(), lp.x, lp.y);
        }
      }
    }

    // Previous Moon orbital trail in Ch3 (animated & locked in RA/Dec coordinates)
    if (view.prevMoon && view.moon) {
      const p1 = project(view.prevMoon.ra, view.prevMoon.dec, cra, cdec, fov, w, h);
      const p2 = project(view.moon.ra, view.moon.dec, cra, cdec, fov, w, h);
      if (p1 && p2) {
        const trailFrac = Math.max(0, Math.min(1, (chapterAge - 0.55) / 1.8));
        if (trailFrac > 0.01) {
          const tx = p1.x + (p2.x - p1.x) * trailFrac;
          const ty = p1.y + (p2.y - p1.y) * trailFrac;
          ctx.save();
          ctx.strokeStyle = rgba(COL.gold, 0.34);
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 5]);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.restore();
        }

        // Ghost ring for Nov 25 position
        const ghostR = Math.max(7, Math.min(18, Math.min(w, h) * 0.014 * (58 / fov)));
        ctx.save();
        ctx.strokeStyle = rgba(COL.lavender, 0.38);
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, ghostR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = '9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = rgba(COL.lavender, 0.55);
        ctx.fillText(view.prevMoon.label, p1.x, p1.y - ghostR - 7);
        ctx.restore();
      }
    }

    // Catalog stars
    for (let si = 0; si < CAT.length; si++) {
      const cs = CAT[si];
      const cp = project(cs.ra, cs.dec, cra, cdec, fov, w, h);
      if (!cp) continue;

      const skipHL = view.skipHighlight && view.skipHighlight.indexOf(cs.n) !== -1;
      const inHL   = !skipHL && activeHL && activeHL.indexOf(cs.c) !== -1;
      const stw    = 0.78 + 0.22 * Math.sin(time * 2.8 + si * 1.7);
      drawStar(ctx, cp.x, cp.y, cs.mag, cs.t, inHL, stw);

      const skipLbl = view.skipLabels && view.skipLabels.indexOf(cs.n) !== -1;
      const shouldLabel = !skipLbl
        && view.labelStars
        && view.labelStars.indexOf(cs.c) !== -1
        && cs.mag < 2.4;

      if (shouldLabel) {
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = rgba(inHL ? COL.gold : COL.lavender, 0.72);
        ctx.fillText(cs.n, cp.x + starRadius(cs.mag) + 7, cp.y + 3);
      }
    }

    // Current Moon
    if (view.moon) {
      const mp = project(view.moon.ra, view.moon.dec, cra, cdec, fov, w, h);
      if (mp) {
        const baseR = Math.max(14, Math.min(w, h) * 0.028);
        const moonR = Math.max(11, Math.min(54, baseR * Math.pow(56 / fov, 0.55)));
        drawMoon(ctx, mp.x, mp.y, moonR, view.moon.illum, view.moon.sunPA);
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = rgba(COL.gold, 0.72);
        ctx.fillText(view.moon.label, mp.x, mp.y + moonR + 17);
      }
    }
  }

  // ── Persistent 3-D Parallax Background Starfield ─
  class BGStarfield {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.stars = [];
      this.ox = 0; this.oy = 0;
      this.tx = 0; this.ty = 0;

      for (let i = 0; i < 550; i++) {
        this.stars.push({
          bx: Math.random(),
          by: Math.random(),
          z:  Math.random(),
          r:  0.35 + Math.random() * 1.35,
          ph: Math.random() * Math.PI * 2,
          sp: 0.7 + Math.random() * 2.2,
        });
      }
    }

    setShift(chapterId) {
      const idx = { ch1: 0, ch2: 1, ch3: 2, ch4: 3, ch5: 4 }[chapterId] || 0;
      this.tx = idx * -85;
      this.ty = idx * -26;
    }

    render(t) {
      const ctx = this.ctx;
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      this.ox += (this.tx - this.ox) * 0.02;
      this.oy += (this.ty - this.oy) * 0.02;

      for (let i = 0; i < this.stars.length; i++) {
        const s   = this.stars[i];
        const par = 0.15 + s.z * 0.85;
        const x   = ((s.bx * w + this.ox * par) % w + w) % w;
        const y   = ((s.by * h + this.oy * par) % h + h) % h;
        const tw  = 0.45 + 0.55 * Math.sin(t * s.sp + s.ph);
        const a   = (0.22 + s.z * 0.55) * tw;
        const sz  = s.r * (0.5 + s.z * 0.55);

        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,240,213,${a})`;
        ctx.fill();
      }
    }
  }

  // ── Sirius Finale & Lock-On Reticle ──────────
  function drawSiriusGlow(ctx, x, y, intensity) {
    for (let i = 4; i >= 0; i--) {
      const r = 22 + i * 24;
      const a = intensity * 0.22 / (i + 1);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0,   rgba(COL.blueWhite, a * 1.1));
      g.addColorStop(0.35,rgba(COL.starlight, a * 0.8));
      g.addColorStop(0.65,rgba(COL.gold, a * 0.35));
      g.addColorStop(1,   rgba(COL.gold, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6-point diffraction spikes
    if (intensity > 0.25) {
      const sa = ((intensity - 0.25) / 0.75) * 0.52;
      ctx.save();
      ctx.lineWidth = 1.1;
      for (let ang = 0; ang < Math.PI; ang += Math.PI / 3) {
        const len = 46 + 62 * intensity;
        const grad = ctx.createLinearGradient(
          x - Math.cos(ang) * len, y - Math.sin(ang) * len,
          x + Math.cos(ang) * len, y + Math.sin(ang) * len
        );
        grad.addColorStop(0,    rgba(COL.starlight, 0));
        grad.addColorStop(0.35, rgba(COL.blueWhite, sa * 0.7));
        grad.addColorStop(0.5,  rgba(COL.starlight, sa));
        grad.addColorStop(0.65, rgba(COL.blueWhite, sa * 0.7));
        grad.addColorStop(1,    rgba(COL.starlight, 0));
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(ang) * len, y - Math.sin(ang) * len);
        ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Brilliant core
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  }

  function drawTargetReticle(ctx, x, y, t, alpha) {
    if (alpha <= 0.01) return;
    const pulse = 1 + 0.04 * Math.sin(t * 2);
    const r = 34 * pulse;

    ctx.save();
    ctx.strokeStyle = rgba(COL.gold, 0.38 * alpha);
    ctx.lineWidth = 0.9;

    // Broken circular arcs
    for (let q = 0; q < 4; q++) {
      const a0 = q * (Math.PI / 2) + 0.22;
      const a1 = (q + 1) * (Math.PI / 2) - 0.22;
      ctx.beginPath();
      ctx.arc(x, y, r, a0, a1);
      ctx.stroke();
    }

    // Subtle outer tick marks
    const tickIn = r + 5;
    const tickOut = r + 11;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let i = 0; i < dirs.length; i++) {
      ctx.beginPath();
      ctx.moveTo(x + dirs[i][0] * tickIn, y + dirs[i][1] * tickIn);
      ctx.lineTo(x + dirs[i][0] * tickOut, y + dirs[i][1] * tickOut);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderFinalSirius(canvas, cam, time, revealAge) {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;

    cam.ra  += (cam.targetRa  - cam.ra)  * 0.12;
    cam.dec += (cam.targetDec - cam.dec) * 0.12;
    cam.fov += (cam.targetFov - cam.fov) * 0.12;

    const cra  = cam.ra;
    const cdec = cam.dec;
    const fov  = cam.fov;

    ctx.fillStyle = COL.bgDeep;
    ctx.fillRect(0, 0, w, h);

    // Radial vignette
    const vig = ctx.createRadialGradient(
      w / 2, h / 2, Math.min(w, h) * 0.15,
      w / 2, h / 2, Math.max(w, h) * 0.7
    );
    vig.addColorStop(0, 'rgba(22, 10, 40, 0.32)');
    vig.addColorStop(1, 'rgba(3, 1, 8, 0.72)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    drawCelestialGrid(ctx, cra, cdec, fov, w, h);

    // Deep field stars around Sirius
    for (let i = 0; i < DEEP.length; i++) {
      const s = DEEP[i];
      const p = project(s.ra, s.dec, cra, cdec, fov, w, h);
      if (!p) continue;
      const tw = 0.45 + 0.55 * Math.sin(time * 2 + i * 0.37);
      drawStar(ctx, p.x, p.y, s.mag, s.t, false, tw);
    }

    for (let fi = 0; fi < FIELD.length; fi++) {
      const fs = FIELD[fi];
      const fp = project(fs.ra, fs.dec, cra, cdec, fov, w, h);
      if (!fp) continue;
      const ftw = 0.5 + 0.5 * Math.sin(time * 2.2 + fi * 0.5);
      drawStar(ctx, fp.x, fp.y, fs.mag, fs.t, false, ftw);
    }

    // Surrounding catalog stars (when zoomed out)
    for (let ci = 0; ci < CAT.length; ci++) {
      const cs = CAT[ci];
      if (cs.n === 'Sirius') continue;
      const cp = project(cs.ra, cs.dec, cra, cdec, fov, w, h);
      if (!cp) continue;
      drawStar(ctx, cp.x, cp.y, cs.mag, cs.t, false, 0.9);
    }

    // Sirius centered
    const sp = project(SIRIUS_RA, SIRIUS_DEC, cra, cdec, fov, w, h);
    if (sp) {
      const breathe = 0.84 + 0.16 * Math.sin(time * 1.6);
      drawSiriusGlow(ctx, sp.x, sp.y, breathe);

      const reticleAlpha = Math.min(1, revealAge / 0.8);
      drawTargetReticle(ctx, sp.x, sp.y, time, reticleAlpha);

      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = rgba(COL.gold, 0.85 * reticleAlpha);
      ctx.fillText('SIRIUS', sp.x, sp.y + 56);

      ctx.font = '300 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = rgba(COL.lavender, 0.65 * reticleAlpha);
      ctx.fillText('α Canis Majoris · HIP 32349', sp.x, sp.y + 72);
    }
  }

  // ── Chapter 5 Multi-Stage Cosmic Journey ─────
  // Earth -> Solar System -> Milky Way Galaxy -> Stereographic Hyper-Zoom to Sirius
  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function stageEnvelope(p, fadeInEnd, fadeOutStart) {
    if (p <= 0 || p >= 1) return 0;
    if (p < fadeInEnd) return p / fadeInEnd;
    if (p > fadeOutStart) return (1 - p) / (1 - fadeOutStart);
    return 1;
  }

  function drawEarthStage(ctx, cx, cy, minDim, p, time) {
    const alpha = p < 0.72 ? 1 : 1 - (p - 0.72) / 0.28;
    if (alpha <= 0.01) return;

    const ease = p * p * (3 - 2 * p);
    const maxR = Math.min(135, minDim * 0.19);
    const r = Math.max(1.8, maxR * Math.pow(0.015, ease));

    ctx.save();
    ctx.globalAlpha = alpha;

    // Atmospheric limb halo
    const atmo = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 2.1);
    atmo.addColorStop(0, 'rgba(130, 195, 255, 0.36)');
    atmo.addColorStop(0.45, 'rgba(90, 140, 235, 0.14)');
    atmo.addColorStop(1, 'rgba(13, 5, 24, 0)');
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Earth body
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    const ocean = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.28, r * 0.08, cx, cy, r * 1.15);
    ocean.addColorStop(0, '#5FA8FF');
    ocean.addColorStop(0.42, '#2255A4');
    ocean.addColorStop(0.78, '#10224C');
    ocean.addColorStop(1, '#070D24');
    ctx.fillStyle = ocean;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    if (r > 6) {
      // Stylized continents & cloud wisps
      ctx.fillStyle = 'rgba(116, 182, 166, 0.32)';
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.18, cy - r * 0.12, r * 0.34, r * 0.22, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + r * 0.28, cy + r * 0.16, r * 0.26, r * 0.2, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 248, 238, 0.24)';
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.1, cy - r * 0.44, r * 0.55, r * 0.09, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + r * 0.05, cy + r * 0.38, r * 0.5, r * 0.08, 0.12, 0, Math.PI * 2);
      ctx.fill();

      // Subtle night-side golden city light clusters
      ctx.fillStyle = rgba(COL.gold, 0.55);
      const lights = [[0.35, -0.1], [0.46, 0.12], [0.22, 0.34], [0.55, -0.22]];
      for (let i = 0; i < lights.length; i++) {
        ctx.beginPath();
        ctx.arc(cx + r * lights[i][0], cy + r * lights[i][1], Math.max(0.8, r * 0.018), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Thin bright crescent rim
    ctx.strokeStyle = 'rgba(190, 225, 255, 0.42)';
    ctx.lineWidth = Math.max(0.8, r * 0.03);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Orbiting Moon beside receding Earth
    if (r > 3) {
      const moonOrbit = r * 2.45;
      const moonAng = -0.45 + time * 0.12;
      const mx = cx + Math.cos(moonAng) * moonOrbit;
      const my = cy + Math.sin(moonAng) * moonOrbit * 0.42;
      ctx.fillStyle = rgba(COL.starlight, 0.85);
      ctx.beginPath();
      ctx.arc(mx, my, Math.max(1.2, r * 0.16), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawSolarSystemStage(ctx, cx, cy, minDim, p, time) {
    const alpha = stageEnvelope(p, 0.18, 0.78);
    if (alpha <= 0.01) return;

    // Expands cleanly past camera, then contracts to a distant golden spark
    const scaleCurve = p < 0.45
      ? 0.25 + 1.15 * (p / 0.45)
      : 1.4 * Math.pow(0.012, (p - 0.45) / 0.55);

    const baseR = minDim * 0.38 * scaleCurve;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate(-0.22);

    // Radiant Sun at center
    const sunR = Math.max(2.5, 18 * Math.min(1.2, scaleCurve));
    const sunHalo = ctx.createRadialGradient(0, 0, 0, 0, 0, sunR * 5.2);
    sunHalo.addColorStop(0, '#FFFFFF');
    sunHalo.addColorStop(0.22, rgba(COL.starlight, 0.9));
    sunHalo.addColorStop(0.5, rgba(COL.gold, 0.35));
    sunHalo.addColorStop(1, rgba(COL.gold, 0));
    ctx.fillStyle = sunHalo;
    ctx.beginPath();
    ctx.arc(0, 0, sunR * 5.2, 0, Math.PI * 2);
    ctx.fill();

    // Planetary orbits in tilted perspective
    const planets = [
      { r: 0.18, sz: 2.2, col: '#C8B8A6', sp: 1.8, ph: 0.6 },
      { r: 0.28, sz: 3.1, col: '#EBD3A8', sp: 1.3, ph: 2.1 },
      { r: 0.40, sz: 3.5, col: '#78B6FF', sp: 1.0, ph: 4.0 }, // Earth
      { r: 0.52, sz: 2.6, col: '#E58F6B', sp: 0.8, ph: 1.1 },
      { r: 0.75, sz: 6.2, col: '#E6C29F', sp: 0.45, ph: 5.2 },
      { r: 0.98, sz: 5.2, col: '#E8C58B', sp: 0.3, ph: 2.8, ring: true },
    ];

    for (let i = 0; i < planets.length; i++) {
      const pl = planets[i];
      const rx = baseR * pl.r;
      const ry = rx * 0.42;
      if (rx < 2) continue;

      ctx.strokeStyle = rgba(pl.r === 0.40 ? COL.blueWhite : COL.gold, 0.24);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      const ang = pl.ph + time * pl.sp * 0.45;
      const px = Math.cos(ang) * rx;
      const py = Math.sin(ang) * ry;
      const pr = Math.max(1.1, pl.sz * Math.min(1.1, scaleCurve));

      if (pl.ring && pr > 2) {
        ctx.strokeStyle = rgba(COL.gold, 0.55);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(px, py, pr * 2.1, pr * 0.68, 0.25, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = pl.col;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawGalaxyStage(ctx, cx, cy, minDim, p, time) {
    const alpha = stageEnvelope(p, 0.2, 0.72);
    if (alpha <= 0.01) return;

    // Blooms outward from Sun spark -> sweeps past galactic spiral arms
    const galScale = minDim * (0.04 + Math.pow(p, 1.55) * 1.65);
    const spin = time * 0.08 + p * 0.35;
    const cosS = Math.cos(spin);
    const sinS = Math.sin(spin);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate(-0.28);

    // Galactic core nebula glow
    const coreR = galScale * 0.42;
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
    core.addColorStop(0, rgba(COL.starlight, 0.5));
    core.addColorStop(0.28, rgba(COL.gold, 0.24));
    core.addColorStop(0.65, rgba(COL.purple, 0.2));
    core.addColorStop(1, rgba(COL.purple, 0));
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.ellipse(0, 0, coreR * 1.4, coreR * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Spiral arm star particles
    for (let i = 0; i < GALAXY_PTS.length; i++) {
      const pt = GALAXY_PTS[i];
      const rx = pt.x * cosS - pt.y * sinS;
      const ry = pt.x * sinS + pt.y * cosS;
      const sx = rx * galScale;
      const sy = (ry * 0.45 + pt.z) * galScale;

      if (Math.abs(sx) > cx + 60 || Math.abs(sy) > cy + 60) continue;
      ctx.fillStyle = rgba(pt.col, pt.a);
      ctx.beginPath();
      ctx.arc(sx, sy, pt.r * (0.65 + p * 0.65), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function runCosmicJourney(canvas, runId, isActiveRun, onDone) {
    const ctx = canvas.getContext('2d');
    const hud = document.getElementById('journey-hud');
    const stageText = document.getElementById('journey-stage');

    const SRA = VIEWS.ch4.cra;
    const SDEC = VIEWS.ch4.cdec;
    const SFOV = VIEWS.ch4.fov;
    const ERA = SIRIUS_RA;
    const EDEC = SIRIUS_DEC;
    const EFOV = 4.2;
    const DUR = 7600;

    const start = performance.now();
    const prevPos = new Map();
    let lastStage = '';

    if (hud) hud.classList.add('visible');

    function frame(now) {
      if (!isActiveRun(runId)) {
        if (hud) hud.classList.remove('visible');
        return;
      }

      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const minDim = Math.min(w, h);
      const elapsed = now - start;
      const t = Math.min(elapsed / DUR, 1);
      const timeSec = now * 0.001;

      // Update stage HUD label cleanly
      let stageLabel = 'Leaving Earth';
      if (t >= 0.74) stageLabel = 'Approaching α Canis Majoris';
      else if (t >= 0.50) stageLabel = 'Milky Way Galaxy';
      else if (t >= 0.24) stageLabel = 'Solar System';

      if (stageText && stageLabel !== lastStage) {
        stageText.textContent = stageLabel;
        lastStage = stageLabel;
      }
      if (hud && t > 0.94) {
        hud.classList.remove('visible');
      }

      ctx.fillStyle = COL.bgDeep;
      ctx.fillRect(0, 0, w, h);

      // Ambient drifting background starlight during cosmic stages
      if (t < 0.78) {
        const bgAlpha = t < 0.65 ? 0.85 : 0.85 * (1 - (t - 0.65) / 0.13);
        for (let i = 0; i < 240; i++) {
          const s = FIELD[i];
          const px = ((s.ra / 24) * w + (t * 40 * (i % 3 + 1))) % w;
          const py = ((s.dec + 90) / 180) * h;
          const tw = 0.5 + 0.5 * Math.sin(timeSec * 2 + i);
          drawStar(ctx, px, py, s.mag, s.t, false, tw * bgAlpha);
        }
      }

      // Stage 1: Earth (0.00 -> 0.30)
      if (t < 0.32) {
        drawEarthStage(ctx, w * 0.5, h * 0.48, minDim, clamp01(t / 0.30), timeSec);
      }

      // Stage 2: Solar System (0.20 -> 0.56)
      if (t >= 0.20 && t <= 0.58) {
        drawSolarSystemStage(ctx, w * 0.5, h * 0.48, minDim, clamp01((t - 0.20) / 0.36), timeSec);
      }

      // Stage 3: Milky Way Galaxy (0.48 -> 0.80)
      if (t >= 0.48 && t <= 0.82) {
        drawGalaxyStage(ctx, w * 0.5, h * 0.48, minDim, clamp01((t - 0.48) / 0.32), timeSec);
      }

      // Stage 4: Stereographic Hyper-Zoom to Sirius (0.66 -> 1.00)
      if (t >= 0.66) {
        const zt = clamp01((t - 0.66) / 0.34);
        const e = zt < 0.5 ? 8 * zt * zt * zt * zt : 1 - Math.pow(-2 * zt + 2, 4) / 2;
        const fieldFade = Math.min(1, zt / 0.25);

        const cra  = SRA  + (ERA  - SRA)  * e;
        const cdec = SDEC + (EDEC - SDEC) * e;
        const fov  = SFOV * Math.pow(EFOV / SFOV, e);

        const pool = fov < 22 ? ALL_DEEP : ALL;

        for (let i = 0; i < pool.length; i++) {
          const s = pool[i];
          const p = project(s.ra, s.dec, cra, cdec, fov, w, h);
          if (!p) { prevPos.delete(i); continue; }

          const prev = prevPos.get(i);
          const tw = (0.6 + 0.4 * Math.sin(now * 0.003 + i * 0.37)) * fieldFade;
          const br = Math.max(0.18, 1 - s.mag / 7.2);

          if (prev && zt > 0.06 && zt < 0.96) {
            const dx  = p.x - prev.x;
            const dy  = p.y - prev.y;
            const len = Math.sqrt(dx * dx + dy * dy);
            if (len > 2.2) {
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(p.x, p.y);
              ctx.strokeStyle = rgba(COL.starlight, br * Math.min(0.55, len / 70) * fieldFade);
              ctx.lineWidth   = Math.max(0.35, 1.25 - s.mag * 0.14);
              ctx.stroke();
            }
          }

          drawStar(ctx, p.x, p.y, s.mag, s.t, false, tw);
          prevPos.set(i, { x: p.x, y: p.y });
        }

        if (zt > 0.52) {
          const sp = project(ERA, EDEC, cra, cdec, fov, w, h);
          if (sp) {
            drawSiriusGlow(ctx, sp.x, sp.y, (zt - 0.52) / 0.48);
          }
        }
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        if (hud) hud.classList.remove('visible');
        onDone();
      }
    }

    requestAnimationFrame(frame);
  }

  // ── Chapter 6 Finale Binary-Star Renderer ────
  function renderFinaleCanvas(canvas, time) {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const minDim = Math.min(w, h);

    ctx.clearRect(0, 0, w, h);

    // Subtle binary orbital ring behind Rohant's blessing card
    const rx = Math.min(340, minDim * 0.42);
    const ry = rx * 0.56;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.18);

    ctx.strokeStyle = rgba(COL.gold, 0.12);
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 9]);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Twin companion stars orbiting gracefully in harmony
    const ang1 = time * 0.22;
    const ang2 = ang1 + Math.PI;
    const stars = [
      { x: Math.cos(ang1) * rx, y: Math.sin(ang1) * ry, col: COL.gold },
      { x: Math.cos(ang2) * rx, y: Math.sin(ang2) * ry, col: COL.blueWhite },
    ];

    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const halo = ctx.createRadialGradient(st.x, st.y, 0, st.x, st.y, 34);
      halo.addColorStop(0, rgba(st.col, 0.55));
      halo.addColorStop(0.35, rgba(st.col, 0.18));
      halo.addColorStop(1, rgba(st.col, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(st.x, st.y, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(st.x, st.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ── Interactive Pan & Zoom Controller ────────
  const cameras = {};

  function resetCamera(id) {
    if (VIEWS[id]) {
      const v = VIEWS[id];
      cameras[id] = {
        ra: v.cra, dec: v.cdec, fov: v.fov,
        targetRa: v.cra, targetDec: v.cdec, targetFov: v.fov,
        minFov: v.minFov, maxFov: v.maxFov,
      };
    } else if (id === 'ch5') {
      cameras.ch5 = {
        ra: SIRIUS_RA, dec: SIRIUS_DEC, fov: 4.2,
        targetRa: SIRIUS_RA, targetDec: SIRIUS_DEC, targetFov: 4.2,
        minFov: 1.8, maxFov: 28,
      };
    }
    return cameras[id];
  }

  function attachMapInteraction(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const canvas = section.querySelector('.sky-canvas');
    if (!canvas) return;

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener('pointerdown', (ev) => {
      if (sectionId === 'ch5' && !canvas.classList.contains('interactive')) return;
      dragging = true;
      lastX = ev.clientX;
      lastY = ev.clientY;
      canvas.classList.add('dragging');
      document.body.style.userSelect = 'none';
      canvas.setPointerCapture(ev.pointerId);
    });

    canvas.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const cam = cameras[sectionId];
      if (!cam) return;

      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;

      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const scale = Math.min(w, h) / (4 * Math.tan(cam.fov * 0.25 * D2R));

      // Stereographic near-center projection has x ≈ dRA, y ≈ dDec, so 1 px = 1/scale radians
      const radPerPx = 1 / scale;
      const cosDec = Math.max(0.25, Math.cos(cam.targetDec * D2R));

      cam.userMoved = true;
      cam.targetRa  = (cam.targetRa + (dx * radPerPx) / (15 * D2R * cosDec) + 24) % 24;
      cam.targetDec = Math.max(-75, Math.min(75, cam.targetDec + (dy * radPerPx) / D2R));
    });

    const endDrag = () => {
      dragging = false;
      canvas.classList.remove('dragging');
      document.body.style.userSelect = '';
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    canvas.addEventListener('wheel', (ev) => {
      if (sectionId === 'ch5' && !canvas.classList.contains('interactive')) return;
      ev.preventDefault();
      const cam = cameras[sectionId];
      if (!cam) return;
      const factor = ev.deltaY > 0 ? 1.12 : 0.89;
      cam.targetFov = Math.max(cam.minFov, Math.min(cam.maxFov, cam.targetFov * factor));
    }, { passive: false });

    const controls = section.querySelector('.map-controls');
    if (controls) {
      controls.addEventListener('click', (ev) => {
        const btn = ev.target.closest('.map-btn');
        if (!btn) return;
        const cam = cameras[sectionId];
        if (!cam) return;
        const action = btn.dataset.action;
        if (action === 'zoom-in') {
          cam.targetFov = Math.max(cam.minFov, cam.targetFov * 0.78);
        } else if (action === 'zoom-out') {
          cam.targetFov = Math.min(cam.maxFov, cam.targetFov * 1.28);
        } else if (action === 'reset') {
          const def = VIEWS[sectionId];
          if (def) {
            cam.targetRa  = def.cra;
            cam.targetDec = def.cdec;
            cam.targetFov = def.fov;
            cam.activeHL  = null;
            const firstKey = def.highlight && def.highlight[0];
            if (firstKey) selectConstellationLore(sectionId, firstKey, true);
          }
        }
      });
    }
  }

  // ── Moon Inset & Constellation Significance ─
  function renderMoonInset() {
    const c = document.getElementById('moon-inset-canvas');
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 38;
    c.width  = Math.round(size * dpr);
    c.height = Math.round(size * dpr);
    c.style.width  = size + 'px';
    c.style.height = size + 'px';
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    drawMoon(ctx, size * 0.5, size * 0.5, size * 0.34, 0.16, 66);
  }

  function updateLocateMoonButton(isViewingMoon) {
    const btn = document.getElementById('btn-locate-moon');
    if (!btn) return;
    btn.textContent = isViewingMoon ? 'Orion ↺' : 'Locate ↗';
    btn.setAttribute('aria-label', isViewingMoon ? 'Return to Orion and Canis Major' : 'Locate 28 March Moon in Capricornus');
  }

  function selectConstellationLore(chapterId, conKey, skipCameraMove) {
    const section = document.getElementById(chapterId);
    const chapterLore = CON_LORE[chapterId];
    if (!section || !chapterLore || !chapterLore[conKey]) return;

    const info = chapterLore[conKey];
    const chips = section.querySelectorAll('.con-chip');
    for (let i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('active', chips[i].dataset.con === conKey);
    }

    const titleEl = section.querySelector('.lore-title');
    const bodyEl  = section.querySelector('.lore-meaning');
    if (titleEl) titleEl.textContent = info.title;
    if (bodyEl) {
      bodyEl.textContent = '';
      const s1 = document.createElement('strong');
      s1.textContent = 'Represents: ';
      const t1 = document.createTextNode(info.represents + ' ');
      const s2 = document.createElement('strong');
      s2.textContent = 'Their road: ';
      const t2 = document.createTextNode(info.road);
      bodyEl.appendChild(s1);
      bodyEl.appendChild(t1);
      bodyEl.appendChild(s2);
      bodyEl.appendChild(t2);
    }

    const cam = cameras[chapterId];
    if (cam) {
      cam.activeHL = info.hl || null;
      if (!skipCameraMove && info.focus) {
        cam.targetRa  = info.focus.ra;
        cam.targetDec = info.focus.dec;
        cam.targetFov = info.focus.fov;
      }
    }

    if (chapterId === 'ch4') {
      updateLocateMoonButton(conKey === 'Capricornus');
    }
  }

  // ── Application State & Navigation ───────────
  const CHAPTER_ORDER = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6'];
  let currentCh = 'ch1';
  let activeRenderer = null;
  let bg = null;
  let ch5RunId = 0;
  let ch5Timers = [];

  function clearCh5Timers() {
    while (ch5Timers.length) {
      clearTimeout(ch5Timers.pop());
    }
  }

  function updateNavDots(id) {
    const dots = document.querySelectorAll('.nav-dot');
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('active', dots[i].dataset.target === id);
    }
  }

  function resetChapter5UI() {
    clearCh5Timers();
    ch5RunId++;
    const overlay = document.getElementById('zoom-overlay');
    const card    = document.getElementById('star-card');
    const nav     = document.getElementById('chapter-nav');
    const hud     = document.getElementById('journey-hud');
    const ch5Canvas = document.querySelector('#ch5 .sky-canvas');

    if (overlay) overlay.classList.remove('visible', 'fading');
    if (card) card.classList.remove('visible');
    if (nav) nav.classList.remove('hidden');
    if (hud) hud.classList.remove('visible');
    if (ch5Canvas) ch5Canvas.classList.remove('interactive');
  }

  function activateSiriusView(canvas, cam, card) {
    const revealStart = performance.now() * 0.001;
    canvas.classList.add('interactive');
    activeRenderer = (t) => {
      if (!cam.userMoved) {
        const narrowOffset = (window.innerWidth <= 900 && card.classList.contains('visible')) ? 1.15 : 0;
        cam.targetDec = SIRIUS_DEC - narrowOffset;
      }
      renderFinalSirius(canvas, cam, t, Math.max(0, t - revealStart));
    };
  }

  function goTo(id, options) {
    if (!id) return;
    const opts = options || {};
    if (id === currentCh && id !== 'ch5') return;

    // Cancel any running Chapter 5 sequence if leaving or replaying
    resetChapter5UI();

    const cur = document.getElementById(currentCh);
    if (cur && currentCh !== id) cur.classList.remove('active');

    const nxt = document.getElementById(id);
    if (nxt) nxt.classList.add('active');

    updateNavDots(id);
    if (bg) bg.setShift(id);

    if (VIEWS[id]) {
      const canvas = nxt.querySelector('.sky-canvas');
      const cam = resetCamera(id);
      const enterTime = performance.now() * 0.001;
      const defaultLoreKey = VIEWS[id].highlight && VIEWS[id].highlight[0];
      if (defaultLoreKey) selectConstellationLore(id, defaultLoreKey, true);
      if (canvas) {
        sizeCanvas(canvas);
        activeRenderer = (t) => renderSkyMap(canvas, VIEWS[id], cam, t, enterTime);
      }
    } else if (id === 'ch5') {
      activeRenderer = null;
      startChapter5(nxt, Boolean(opts.skipIntro));
    } else if (id === 'ch6') {
      const finaleCanvas = nxt.querySelector('.finale-canvas');
      if (finaleCanvas) {
        sizeCanvas(finaleCanvas);
        activeRenderer = (t) => renderFinaleCanvas(finaleCanvas, t);
      } else {
        activeRenderer = null;
      }
    } else {
      activeRenderer = null;
    }

    currentCh = id;
  }

  function startChapter5(section, skipIntro) {
    const myRunId = ++ch5RunId;
    const isActiveRun = (id) => id === ch5RunId && currentCh === 'ch5';

    const canvas  = section.querySelector('.sky-canvas');
    const overlay = document.getElementById('zoom-overlay');
    const card    = document.getElementById('star-card');
    const nav     = document.getElementById('chapter-nav');

    sizeCanvas(canvas);
    const cam = resetCamera('ch5');

    if (skipIntro) {
      activateSiriusView(canvas, cam, card);
      card.classList.add('visible');
      return;
    }

    // Hide nav rail during transition overlay, show black overlay
    if (nav) nav.classList.add('hidden');
    overlay.classList.add('visible');

    // Hold black overlay for 1.5s, then fade into Earth -> Solar System -> Galaxy -> Sirius
    ch5Timers.push(setTimeout(() => {
      if (!isActiveRun(myRunId)) return;
      overlay.classList.add('fading');

      runCosmicJourney(canvas, myRunId, isActiveRun, () => {
        if (!isActiveRun(myRunId)) return;

        overlay.classList.remove('visible', 'fading');
        if (nav) nav.classList.remove('hidden');
        activateSiriusView(canvas, cam, card);

        // Let centered Sirius shine for 0.9s before unveiling the Dedication Data Card
        ch5Timers.push(setTimeout(() => {
          if (!isActiveRun(myRunId)) return;
          card.classList.add('visible');
        }, 900));
      });
    }, 1500));
  }

  // ── HiDPI Canvas Sizing ──────────────────────
  function sizeCanvas(c) {
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    c.width  = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    c.style.width  = w + 'px';
    c.style.height = h + 'px';
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function resizeAll() {
    if (bg) sizeCanvas(bg.canvas);
    const canvases = document.querySelectorAll('.sky-canvas, .finale-canvas');
    for (let i = 0; i < canvases.length; i++) {
      sizeCanvas(canvases[i]);
    }
  }

  // ── Main Animation Loop ──────────────────────
  function loop(now) {
    const t = now * 0.001;
    if (bg) bg.render(t);
    if (activeRenderer) activeRenderer(t);
    requestAnimationFrame(loop);
  }

  // ── Initialisation ───────────────────────────
  function init() {
    const bgCanvas = document.getElementById('bg-canvas');
    sizeCanvas(bgCanvas);
    bg = new BGStarfield(bgCanvas);

    // Chapter progression buttons
    document.getElementById('btn-begin').addEventListener('click', () => goTo('ch2'));

    document.querySelectorAll('.btn-next').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-next');
        if (target) goTo(target);
      });
    });

    // Side rail navigation
    document.querySelectorAll('.nav-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const target = dot.getAttribute('data-target');
        if (target) goTo(target);
      });
    });

    // Chapter 5 & Chapter 6 actions
    const btnReplay = document.getElementById('btn-replay');
    if (btnReplay) {
      btnReplay.addEventListener('click', () => goTo('ch5'));
    }

    const btnBackSirius = document.getElementById('btn-back-sirius');
    if (btnBackSirius) {
      btnBackSirius.addEventListener('click', () => goTo('ch5', { skipIntro: true }));
    }

    const btnRestart = document.getElementById('btn-restart');
    if (btnRestart) {
      btnRestart.addEventListener('click', () => goTo('ch1'));
    }

    // Keyboard navigation (ArrowRight/ArrowLeft)
    window.addEventListener('keydown', (ev) => {
      const idx = CHAPTER_ORDER.indexOf(currentCh);
      if (ev.key === 'ArrowRight' && idx < CHAPTER_ORDER.length - 1) {
        goTo(CHAPTER_ORDER[idx + 1]);
      } else if (ev.key === 'ArrowLeft' && idx > 0) {
        goTo(CHAPTER_ORDER[idx - 1]);
      }
    });

    // Interactive pan/zoom on all sky canvases
    ['ch2', 'ch3', 'ch4', 'ch5'].forEach(attachMapInteraction);

    // Render 28 March 2022 Waning Crescent Moon medallion & wire constellation lore chips
    renderMoonInset();

    ['ch2', 'ch3', 'ch4'].forEach((chId) => {
      const section = document.getElementById(chId);
      if (!section) return;
      section.querySelectorAll('.con-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          selectConstellationLore(chId, chip.dataset.con, false);
        });
      });
    });

    const btnLocateMoon = document.getElementById('btn-locate-moon');
    if (btnLocateMoon) {
      btnLocateMoon.addEventListener('click', () => {
        const ch4 = document.getElementById('ch4');
        const activeChip = ch4 && ch4.querySelector('.con-chip.active');
        const onCap = activeChip && activeChip.dataset.con === 'Capricornus';
        selectConstellationLore('ch4', onCap ? 'Orion' : 'Capricornus', false);
      });
    }

    // Resize listener
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeAll, 140);
    });

    requestAnimationFrame(loop);
    document.body.classList.add('ready');
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(init);
  } else {
    window.addEventListener('DOMContentLoaded', init);
  }
})();
