// Product data (expandable)
const products = [
  // Drivers / Armor Skin
  {
    slug: "glo-2136bk",
    title: "#2136BK ARMOR SKIN Hawk Slip On Style Gloves",
    price: "8.88",
    listPrice: "14.99",
    code: "GLO-2136BK",
    category: "drivers",
    description: "ARMOR SKIN Hawk Slip On Driver Style Synthetic Gloves are tougher than leather and pound for pound the toughest synthetic glove material available. Armor Skin test results proved that it is more wear and abrasion resistant than both pigskin and cowhide."
  },
  {
    slug: "glo-2136bkf",
    title: "#2136BKF ARMOR SKIN Hawk Slip On Style Gloves w/ Fleece liner",
    price: "8.88",
    listPrice: "19.99",
    code: "GLO-2136BKF",
    category: "cold-weather",
    description: "Winter Lined Armor Skin™ Mechanics Glove with Fleece Lining. Armor Skin™ Synthetic Leather. Fleece lined. Stretch back. Color: Black."
  },
  {
    slug: "glo-2139bk",
    title: "#2139BK ARMOR SKIN Hawk Mechanic Style Glove double palm",
    price: "10.60",
    listPrice: "17.99",
    code: "GLO-2139BK",
    category: "mechanics",
    description: "Armor Skin Hawk Tough Synthetic Leather with specially designed palm. PVC reinforced double padded palm and fingertips."
  },
  {
    slug: "glo-2123",
    title: "2123 Majestic Mechanics Glove Knuckle Head Style w/ TPU Guard",
    price: "22.98",
    listPrice: "29.99",
    code: "GLO-2123",
    category: "mechanics",
    description: "Majestic 2123 Knuckle Head Mechanic Style Glove with reversed cowhide palm and TPU knuckle guard."
  },
  // Coated
  {
    slug: "glo-012-9-928",
    title: "Ansell Chemical Resistant Gloves- Black",
    price: "14.99",
    listPrice: "18.99",
    code: "GLO-012-9-928",
    category: "coated",
    description: "Neoprene Coated. Cotton lining enhances puncture and snag resistance. Curved fingers and wing thumb."
  },
  {
    slug: "glo-f4630g",
    title: "Grip Nitrile Micro Foam Coated Gloves",
    price: "3.25",
    listPrice: "5.99",
    code: "GLO-F4630G",
    category: "coated",
    description: "Nitrile micro foam coated gloves for excellent grip."
  },
  // Coated Seamless
  {
    slug: "glo-34-8745",
    title: "G-Tek MaxiFlex Ultimate Seamless Coated Gloves",
    price: "5.89",
    listPrice: "8.99",
    code: "GLO-34-8745",
    category: "coated-seamless",
    description: "Seamless knit with nitrile micro foam coating. Excellent dexterity and grip."
  },
  {
    slug: "glo-34-874",
    title: "G-Tek MaxiFlex Plus Fit Feel Gloves",
    price: "6.49",
    listPrice: "9.49",
    code: "GLO-34-874",
    category: "coated-seamless",
    description: "Seamless construction with foam nitrile coating."
  },
  // Cut Resistant
  {
    slug: "glo-33-g115",
    title: "G-Tek Cut Resistant Seamless Gloves",
    price: "7.25",
    listPrice: "10.99",
    code: "GLO-33-G115",
    category: "cut-resistant",
    description: "High performance cut resistant seamless gloves."
  },
  {
    slug: "glo-068-nk803es",
    title: "Cut Resistant Work Gloves",
    price: "8.15",
    listPrice: "12.50",
    code: "GLO-068-NK803ES",
    category: "cut-resistant",
    description: "Durable cut resistant gloves for industrial use."
  },
  // Disposable
  {
    slug: "glo-nbgppfg",
    title: "Nitrile Disposable Gloves - Powder Free",
    price: "8.99",
    listPrice: "12.99",
    code: "GLO-NBGPPFG",
    category: "disposable",
    description: "Powder free nitrile disposable gloves. Box of 100."
  },
  {
    slug: "glo-2015w",
    title: "Black Disposable Nitrile Gloves",
    price: "7.49",
    listPrice: "11.50",
    code: "GLO-2015W",
    category: "disposable",
    description: "Black powder free nitrile gloves."
  },
  // Welding
  {
    slug: "glo-4700",
    title: "Welding Gloves - Leather",
    price: "18.75",
    listPrice: "24.99",
    code: "GLO-4700",
    category: "welding",
    description: "Heavy duty leather welding gloves."
  },
  {
    slug: "glo-6004",
    title: "GOLDEN GRAIN LEATHER DRIVER W/ PULL STRAP SMALL",
    price: "22.50",
    listPrice: "29.99",
    code: "GLO-6004",
    category: "welding",
    description: "Golden grain leather driver glove with pull strap. Size Small."
  },
  // Work & Utility
  {
    slug: "glo-0914",
    title: "General Purpose Work Gloves",
    price: "4.25",
    listPrice: "6.99",
    code: "GLO-0914",
    category: "work-utility",
    description: "Durable general purpose work gloves."
  },
  {
    slug: "glo-2970",
    title: "Utility Leather Palm Gloves",
    price: "6.88",
    listPrice: "9.99",
    code: "GLO-2970",
    category: "work-utility",
    description: "Leather palm utility gloves for general work."
  },
  // Accessories
  {
    slug: "glo-access-1",
    title: "Glove Clip Holder",
    price: "2.49",
    listPrice: "3.99",
    code: "GLO-ACCESS-1",
    category: "accessories",
    description: "Convenient clip to hold gloves."
  },
  {
    slug: "glo-access-2",
    title: "Glove Liners - Pair",
    price: "3.75",
    listPrice: "5.50",
    code: "GLO-ACCESS-2",
    category: "cold-weather",
    description: "Cotton glove liners for added comfort."
  },
  // Other existing products
  {
    slug: "certkit3",
    title: "CERTKIT3 Deluxe Backpack CERT Kit",
    price: "50.48",
    listPrice: "80.99",
    code: "CERTKIT3",
    category: "cert-kits",
    description: "Deluxe backpack CERT kit with multiple compartments."
  },
  {
    slug: "res-6000",
    title: "3M Half Mask Reusable Respirator 6000 series",
    price: "20.15",
    listPrice: "28.99",
    code: "RES-6000",
    category: "respirators",
    description: "3M 6000 Series Half Facepiece Reusable Respirator."
  },
  {
    slug: "res-7500",
    title: "3M 7500 Series Half Facepiece Respirator",
    price: "42.37",
    listPrice: "55.99",
    code: "RES-7500",
    category: "respirators",
    description: "3M 7500 SERIES HALF FACEPIECE RESPIRATOR"
  },
  {
    slug: "clo-c2930j",
    title: "Adjustable HI VIZ Safety Vests",
    price: "14.89",
    listPrice: "21.99",
    code: "CLO-C2930J-C2931J",
    category: "safety-vests",
    description: "EXPANDABLE VEST. 100% ANSI certified ultra-lightweight fluorescent polyester mesh."
  },
  // Bouffants, Caps & Covers
  {
    slug: "clo-15440",
    title: "Shoe Covers, Disposable, Blue, Non-skid Tread, 400ea/case",
    price: "69.29",
    listPrice: "99.99",
    code: "CLO-15440",
    category: "bouffants-caps-covers",
    description: "Disposable Protective Shoe Cover. Blue with Non-skid Tread. 400ea/case. One size fits all."
  },
  {
    slug: "clo-1819wc-c-5",
    title: "Bouffant Caps/ Hair Nets, Disposable, 19in. 500/cs",
    price: "29.88",
    listPrice: "62.00",
    code: "CLO-1819WC-C-5",
    category: "bouffants-caps-covers",
    description: "Disposable Bouffant Caps or Hair Nets, White 19in. Perfect for Food Service, Clean Room processing, and more. Case of 500."
  },
  {
    slug: "clo-1821w-c-5",
    title: "Bouffant Caps/ Hair Nets, Disposable, 21in. 500/cs",
    price: "31.30",
    listPrice: "69.00",
    code: "CLO-1821W-C-5",
    category: "bouffants-caps-covers",
    description: "Disposable Bouffant Caps or Hair Nets, White 21in. Case of 500. Ideal for food service and clean environments."
  },
  {
    slug: "clo-15821b",
    title: "Bouffant Caps, Disposable, Blue, 21in, 500/cs",
    price: "22.99",
    listPrice: "65.00",
    code: "CLO-15821B",
    category: "bouffants-caps-covers",
    description: "Disposable Bouffant Caps, Blue, 21in. Case of 500."
  },
  // Flashlights & LEDs
  {
    slug: "fla-8600",
    title: "Kelpie LED Pen Size Flashlight 1 Watt",
    price: "6.49",
    listPrice: "7.95",
    code: "FLA-8600",
    category: "flashlights-leds",
    description: "Kelpie Pen Size Flashlight 1 Watt LED. Runs on 1 AA battery included, with On/Off Button and heavy duty aluminum body. 4.5 inches long x .75 inches in diameter. Color may vary."
  },
  {
    slug: "aa-fla-3000",
    title: "TAC ACE Flashlight 16 LED 60 Lumens",
    price: "8.15",
    listPrice: "9.95",
    code: "AA-FLA-3000",
    category: "flashlights-leds",
    description: "TAC ACE Flashlight with 16 LEDs producing 60 Lumens."
  },
  {
    slug: "fla-855",
    title: "OFFSIDER w/ HOLSTER, CREE LED Flashlight, 320 Lumens",
    price: "19.48",
    listPrice: "29.95",
    code: "FLA-855",
    category: "flashlights-leds",
    description: "OFFSIDER CREE LED Flashlight with holster. 320 Lumens."
  },
  {
    slug: "aa-fla-1000",
    title: "Small Flashlight, Bushman 9 LED",
    price: "5.24",
    listPrice: "9.95",
    code: "AA-FLA-1000",
    category: "flashlights-leds",
    description: "Compact Bushman 9 LED flashlight."
  },
  {
    slug: "aa-fla-2000",
    title: "Small Flashlight, Simply Sheila 9 LED",
    price: "5.24",
    listPrice: "9.95",
    code: "AA-FLA-2000",
    category: "flashlights-leds",
    description: "Compact Simply Sheila 9 LED flashlight."
  },
  // Heat Stress
  {
    slug: "clon-396-602b",
    title: "Evaporative Cooling Towel",
    price: "5.65",
    listPrice: "10.99",
    code: "CLON-396-602B",
    category: "heat-stress",
    description: "Evaporative cooling towel for heat stress relief. Stay cool in hot environments."
  },
  // Tools
  {
    slug: "pai-245",
    title: "#245 Marking Stick",
    price: "15.89",
    listPrice: "34.95",
    code: "PAI-245",
    category: "tools",
    description: "#245 Marking Stick. Durable marking tool for industrial use."
  },
  // Eye Protection
  {
    slug: "eye-1715c",
    title: "INOX F-I - Clear Lens with Clear Frame",
    price: "1.82",
    listPrice: "4.99",
    code: "EYE-1715C",
    category: "eye-protection",
    description: "INOX F-I safety glasses with clear lens and clear frame. Lightweight and economical."
  },
  {
    slug: "eye-1715rt-c-af",
    title: "INOX F-II Clear Anti-Fog Anti-Scratch Safety Glasses",
    price: "3.88",
    listPrice: "6.49",
    code: "EYE-1715RT-C-AF",
    category: "eye-protection",
    description: "INOX F-II Clear Safety Glasses with Clear Anti-Fog and Anti-Scratch Coated Lens, Clear Frame."
  },
  {
    slug: "eye-1724c",
    title: "INOX ENFORCER Safety Glasses, Clear Lens, Black Frame",
    price: "5.29",
    listPrice: "9.99",
    code: "EYE-1724C",
    category: "eye-protection",
    description: "INOX ENFORCER Safety Glasses with clear lens and black frame. Anti-scratch."
  },
  {
    slug: "eye-1724g",
    title: "INOX ENFORCER Safety Glasses, Grey Lens, Black Frame",
    price: "5.29",
    listPrice: "9.99",
    code: "EYE-1724G",
    category: "eye-protection",
    description: "INOX ENFORCER Safety Glasses, Anti-Scratch, Grey Lens, Black Frame."
  },
  {
    slug: "eye-412-25679",
    title: "NEMESIS Anti-Fog Scratch-Resistant Safety Glasses, Clear",
    price: "8.99",
    listPrice: "9.99",
    code: "EYE-412-25679",
    category: "eye-protection",
    description: "NEMESIS Anti-Fog, Scratch-Resistant Safety Glasses, Clear Lens, Black Frame."
  },
  {
    slug: "m-sl1720bm-af",
    title: "INOX ECLIPSE Safety Glasses - Blue Mirror Lens",
    price: "5.49",
    listPrice: "21.99",
    code: "M-SL1720BM-AF",
    category: "eye-protection",
    description: "INOX ECLIPSE Safety Glasses with Blue Mirror Lens and Silver Frame."
  },
  // First Aid
  {
    slug: "fir-fao-442",
    title: "First Aid Kit, 299 piece, All Purpose Soft Bag",
    price: "17.49",
    listPrice: "29.99",
    code: "FIR-FAO-442",
    category: "first-aid",
    description: "299-piece all-purpose first aid kit in a soft bag. Ideal for workplaces and vehicles."
  },
  {
    slug: "fir-220o",
    title: "First Aid Kit Auto Vehicle Hard Case 93 pieces",
    price: "20.35",
    listPrice: "44.99",
    code: "FIR-220O",
    category: "first-aid",
    description: "93-piece first aid kit in a hard case designed for vehicles and autos."
  },
  {
    slug: "fir-579-520fr",
    title: "First Responder First Aid Kit 158 piece",
    price: "139.95",
    listPrice: "179.95",
    code: "FIR-579-520FR",
    category: "first-aid",
    description: "Professional 158-piece First Responder first aid kit."
  },
  {
    slug: "fir-579-3060",
    title: "Bloodborne Pathogen Personal Protection Kit",
    price: "25.99",
    listPrice: "39.99",
    code: "FIR-579-3060",
    category: "first-aid",
    description: "Bloodborne Pathogen Personal Protection Kit for emergency response."
  },
  // Head Protection
  {
    slug: "hea-138-14811",
    title: "Bump Cap, White",
    price: "6.35",
    listPrice: "7.99",
    code: "HEA-138-14811",
    category: "head-protection",
    description: "White bump cap for lightweight head protection."
  },
  {
    slug: "hea-138-14813",
    title: "Bump Cap, Blue",
    price: "6.35",
    listPrice: "7.99",
    code: "HEA-138-14813",
    category: "head-protection",
    description: "Blue bump cap for lightweight head protection."
  },
  {
    slug: "hea-pcbc",
    title: "Bump Cap Insert for Baseball Cap",
    price: "5.99",
    listPrice: "14.99",
    code: "HEA-PCBC",
    category: "head-protection",
    description: "Bump Cap Insert that fits inside a standard baseball cap."
  },
  {
    slug: "hea-1404r-w",
    title: "DURASHELL Hard Hat, White, 4PT Ratchet Suspension",
    price: "9.49",
    listPrice: "11.99",
    code: "HEA-1404R-W",
    category: "head-protection",
    description: "White DURASHELL Hard Hat with 4-point ratchet suspension."
  },
  {
    slug: "hea-1416r-w",
    title: "DURASHELL Full Brim Hard Hat, 6PT Ratchet",
    price: "11.49",
    listPrice: "14.99",
    code: "HEA-1416R-W",
    category: "head-protection",
    description: "DURASHELL Full Brim Hard Hat with 6-point ratchet suspension."
  },
  {
    slug: "hea-19828-cert",
    title: "Hard Hat, Green, with CERT imprint",
    price: "9.92",
    listPrice: "18.99",
    code: "HEA-19828-CERT",
    category: "head-protection",
    description: "Green Hard Hat with CERT imprint on sides in white. Ideal for CERT teams."
  },
  // Hearing Protection
  {
    slug: "ear-14311",
    title: "DURAPLUG Foam Tapered Ear Plugs Corded, NRR 32dB, 100 PR/BX",
    price: "14.49",
    listPrice: "34.99",
    code: "EAR-14311",
    category: "hearing-protection",
    description: "DURAPLUG Foam Tapered Ear Plugs, Corded, NRR 32dB. Box of 100 pairs."
  },
  {
    slug: "ear-1437y",
    title: "Ear Muff Foldable Lightweight Design NRR 34 dB",
    price: "12.55",
    listPrice: "25.10",
    code: "EAR-1437Y",
    category: "hearing-protection",
    description: "Foldable lightweight ear muffs with NRR 34 dB protection."
  },
  {
    slug: "ear-247-h6a-v",
    title: "OPTIME 95 Earmuffs, 21dB",
    price: "16.29",
    listPrice: "21.99",
    code: "EAR-247-H6A-V",
    category: "hearing-protection",
    description: "OPTIME 95 Earmuffs providing 21dB noise reduction."
  },
  // Packaging - Poly Bags
  {
    slug: "m-pol-10g-076015",
    title: "Low Density Gusset Bags - 1,000/case",
    price: "33.99",
    listPrice: null,
    code: "M-POL-10G-076015",
    category: "poly-bags",
    description: "Low Density Gusset Bags. 1,000 per case."
  },
  {
    slug: "m-pol-f40508",
    title: "5x8 Clear Line Single Track Seal Top Bags - 1,000/case",
    price: "45.51",
    listPrice: "65.00",
    code: "M-POL-F40508",
    category: "poly-bags",
    description: "5x8 Clear Line Single Track Seal Top Bags. 1,000 per case."
  },
  // Packaging - Cable Ties
  {
    slug: "aa-cab-s145-50-nat",
    title: "Cable Ties, 14.5 In, 50lb, Natural, 100ea/BAG",
    price: "3.98",
    listPrice: "9.99",
    code: "AA-CAB-S145-50-NAT",
    category: "cable-ties",
    description: "Cable Ties, 14.5 inch, 50lb tensile strength, Natural color. 100 per bag."
  },
  {
    slug: "aa-cab-p4-18",
    title: "Cable Ties, 4inch x 18#, Natural 1000each/Bag",
    price: "5.99",
    listPrice: "24.95",
    code: "AA-CAB-P4-18",
    category: "cable-ties",
    description: "Cable Ties, 4 inch x 18 lb, Natural. 1000 per bag."
  },
  // Packaging - Tape
  {
    slug: "pac-bp1848bc",
    title: "Clear Packaging Tape 48mm x 100m, 36 Rolls/Case",
    price: "76.32",
    listPrice: "159.00",
    code: "PAC-BP1848BC",
    category: "packaging-tape",
    description: "Clear Packaging Tape 48mm x 100m. 36 rolls per case."
  },
  {
    slug: "pac-dsp41-401",
    title: "Glue Dot 1/2inch dia SUPER HIGH tac low profile 1500 roll",
    price: "17.35",
    listPrice: null,
    code: "PAC-DSP41-401",
    category: "packaging-tape",
    description: "Glue Dot 1/2 inch diameter SUPER HIGH tac low profile. 1500 per roll."
  },
  // Janitorial - Sanitizer
  {
    slug: "jan-108-8-hs-pr",
    title: "Blaster Hand Sanitizer, 80% Alcohol Antiseptic Solution, 8.5oz",
    price: "5.90",
    listPrice: "9.99",
    code: "JAN-108-8-HS-PR",
    category: "sanitizer",
    description: "Blaster Hand Sanitizer, 80% Alcohol Antiseptic Solution, 8.5oz bottle."
  },
  // CERT Kits
  {
    slug: "certkit1",
    title: "CERTKIT1 Basic 5 Compartment Backpack CERT Kit",
    price: "34.88",
    listPrice: "49.99",
    code: "CERTKIT1",
    category: "cert-kits",
    description: "Basic 5 Compartment Backpack CERT Kit. Essential supplies for CERT teams."
  },
  {
    slug: "certkit2",
    title: "CERTKIT2 Basic Cargo Bag CERT Kit",
    price: "35.88",
    listPrice: "54.99",
    code: "CERTKIT2",
    category: "cert-kits",
    description: "Basic Cargo Bag CERT Kit. Starter kit in a durable cargo bag."
  },
  // CERT Packs & Bags
  {
    slug: "cer-bp-5c",
    title: "CERT Backpack, 5 compartments, with CERT logo",
    price: "24.59",
    listPrice: "45.99",
    code: "CER-BP-5C",
    category: "cert-packs-bags",
    description: "CERT Backpack with 5 compartments and CERT logo."
  },
  {
    slug: "cer-st55crt",
    title: "CERT Cargo or Duffel Bag, with shoulder strap",
    price: "25.49",
    listPrice: "46.99",
    code: "CER-ST55CRT",
    category: "cert-packs-bags",
    description: "CERT Cargo or Duffel Bag with shoulder strap and 2 zipper pockets."
  },
  {
    slug: "cer-bp-dxl",
    title: "CERT Backpack, deluxe model, multiple compartments",
    price: "34.95",
    listPrice: "64.99",
    code: "CER-BP-DXL",
    category: "cert-packs-bags",
    description: "Deluxe CERT Backpack with multiple compartments and CERT logo."
  },

  // CERT Basic Gear (from archived TCR site)
  {
    slug: "cer-lightstick-green",
    title: "Light Stick, Green, 12 hour, 6 inch",
    price: "1.39",
    listPrice: "3.49",
    code: "CER-LIGHTSTICK-GREEN",
    category: "cert-basic-gear",
    description: "Green 12-hour light stick, 6 inch. Essential for low-light CERT operations."
  },
  {
    slug: "cer-chinstrap",
    title: "Chin Strap for Hard Hat (hard hat not included)",
    price: "1.89",
    listPrice: "4.29",
    code: "CER-CHINSTRAP",
    category: "cert-basic-gear",
    description: "Chin strap for hard hat. Hard hat not included."
  },
  {
    slug: "cer-chinstrap-guard",
    title: "Chin Strap with Chin Guard, for use with hard hat",
    price: "2.15",
    listPrice: "4.49",
    code: "CER-CHINSTRAP-GUARD",
    category: "cert-basic-gear",
    description: "Chin strap with chin guard for hard hat (hard hat not included)."
  },
  {
    slug: "cer-visitor-specs",
    title: "Safety Glass, Clear Lens, Visitor Spec, Fits Over Prescription Glasses",
    price: "2.59",
    listPrice: "4.09",
    code: "CER-VISITOR-SPECS",
    category: "cert-basic-gear",
    description: "Visitor safety glasses with clear lens. Fits over prescription glasses."
  },
  {
    slug: "cer-goggle-direct",
    title: "Safety Goggle, Clear Lens, Direct Vent",
    price: "2.59",
    listPrice: "4.09",
    code: "CER-GOGGLE-DIRECT",
    category: "cert-basic-gear",
    description: "Safety goggles with clear lens and direct vent."
  },
  {
    slug: "cer-goggle-indirect",
    title: "Safety Goggle, Splash Guard, Clear Lens, Indirect Vent, Anti-Fog",
    price: "2.89",
    listPrice: "4.49",
    code: "CER-GOGGLE-INDIRECT",
    category: "cert-basic-gear",
    description: "Splash guard safety goggles with clear anti-fog lens and indirect vent."
  },
  {
    slug: "cer-utility-glove",
    title: "Work glove utility, leather palm, canvas back",
    price: "3.18",
    listPrice: "5.99",
    code: "CER-UTILITY-GLOVE",
    category: "cert-basic-gear",
    description: "Utility work glove with leather palm and canvas back."
  },
  {
    slug: "cer-vest-mxl",
    title: "CERT imprinted, Hi-Viz Green Mesh Vest, Size: Unisize (M-XL)",
    price: "7.60",
    listPrice: "14.99",
    code: "CER-VEST-MXL",
    category: "cert-basic-gear",
    description: "CERT imprinted high-visibility green mesh vest. Size Unisize (M-XL)."
  },
  {
    slug: "cer-vest-2x3x",
    title: "CERT Imprinted, Hi-Viz Green Mesh Vest, Size: 2X-3X",
    price: "8.60",
    listPrice: "16.99",
    code: "CER-VEST-2X3X",
    category: "cert-basic-gear",
    description: "CERT imprinted high-visibility green mesh vest. Size 2X-3X."
  },
  {
    slug: "cer-dust-mask",
    title: "Disposable Dust Masks - Nuisance Level, Box of 50",
    price: "9.88",
    listPrice: "15.99",
    code: "CER-DUST-MASK",
    category: "cert-basic-gear",
    description: "Disposable nuisance-level dust masks. Box of 50."
  },
  {
    slug: "cer-hardhat-green",
    title: "Hard Hat, Green, with CERT imprint on sides in white",
    price: "9.92",
    listPrice: "18.99",
    code: "CER-HARDHAT-GREEN",
    category: "cert-basic-gear",
    description: "Green hard hat with CERT imprint on the sides in white."
  },
  {
    slug: "cer-incident-vest",
    title: "Incident Command Vest",
    price: "16.39",
    listPrice: "22.99",
    code: "CER-INCIDENT-VEST",
    category: "cert-basic-gear",
    description: "Incident Command Vest for CERT team leadership and organization."
  },
  {
    slug: "cer-bp-5c-basic",
    title: "CERT Backpack, 5 compartments, with CERT logo",
    price: "24.59",
    listPrice: "45.99",
    code: "CER-BP-5C-BASIC",
    category: "cert-basic-gear",
    description: "CERT Backpack with 5 compartments and CERT logo."
  },
  {
    slug: "cer-cargo-bag",
    title: "CERT Cargo or Duffel Bag, with shoulder strap, 2 zipper pockets",
    price: "25.49",
    listPrice: "46.99",
    code: "CER-CARGO-BAG",
    category: "cert-basic-gear",
    description: "CERT Cargo or Duffel Bag with shoulder strap and 2 zipper pockets."
  },
  {
    slug: "cer-bp-deluxe",
    title: "CERT Backpack, deluxe model, with multiple compartments & CERT logo",
    price: "48.95",
    listPrice: "74.99",
    code: "CER-BP-DELUXE",
    category: "cert-basic-gear",
    description: "Deluxe CERT Backpack with multiple compartments and CERT logo."
  }
];