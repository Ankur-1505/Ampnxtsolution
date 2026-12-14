export type ProductCategory =
  | "amplifiers"
  | "soundbars"
  | "speakers"
  | "projectors";

export type ProductCondition = "Tested Pre-Owned" | "Brand New";

export type StockStatus =
  | "Live Demo Ready"
  | "In Stock"
  | "Reserved"
  | "Sold";

export interface MarketplaceProduct {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  status: StockStatus;
  priceLabel: string;
  shortSpec: string;
  specs: string[];
  conditionNote: string;
  warranty: string;
  panIndiaDelivery: boolean;
  demoAvailable: boolean;
  featured?: boolean;
}

export const MARKETPLACE_CATEGORIES: {
  slug: ProductCategory;
  label: string;
  description: string;
}[] = [
  {
    slug: "amplifiers",
    label: "Amplifiers",
    description: "AV Receivers, Dolby Atmos Flagships & Integrated Stereo Amps",
  },
  {
    slug: "soundbars",
    label: "Soundbars",
    description: "Dolby Atmos Soundbars & Wireless Subwoofer Systems",
  },
  {
    slug: "speakers",
    label: "Speakers",
    description: "Floorstanders, Bookshelf Monitors, Subwoofers & Atmos Heights",
  },
  {
    slug: "projectors",
    label: "Projectors",
    description: "4K Home Cinema Projectors & Motorized Acoustic Screens",
  },
];

export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "marantz-sr7015-preowned",
    name: "Marantz SR7015 9.2-Ch 8K AV Receiver",
    brand: "Marantz",
    category: "amplifiers",
    condition: "Tested Pre-Owned",
    status: "Live Demo Ready",
    priceLabel: "Enquire for Stock Price",
    shortSpec: "9.2 Ch • 125W/ch • Dolby Atmos & DTS:X • 8K HDMI 2.1",
    specs: [
      "9.2 channel discrete power amplifier (125W @ 8 Ohm)",
      "Dolby Atmos, DTS:X, IMAX Enhanced & Auro-3D",
      "Audyssey MultEQ XT32 room calibration",
      "HDAM preamp stage with warm musical signature",
    ],
    conditionNote:
      "Client-exchanged unit. Unopened, un-repaired, and thermal load-tested across all 9 channels at our Ghatkopar East bench.",
    warranty: "1-Month AmpNxt Tested Warranty",
    panIndiaDelivery: true,
    demoAvailable: true,
    featured: true,
  },
  {
    id: "denon-avr-x1000-bt",
    name: "Denon AVR-X1000 5.1-Ch Network AV Receiver",
    brand: "Denon",
    category: "amplifiers",
    condition: "Tested Pre-Owned",
    status: "Live Demo Ready",
    priceLabel: "Enquire for Stock Price",
    shortSpec: "5.1 Ch • 80W/ch • Audyssey MultEQ XT • Optional Internal BT Kit",
    specs: [
      "5.1 channel discrete amplifier (80W @ 8 Ohm, 20Hz–20kHz)",
      "Audyssey MultEQ XT room acoustic correction",
      "5 HDMI inputs with ARC & AirPlay network streaming",
      "Optional imported internal Bluetooth kit available (explicitly disclosed)",
    ],
    conditionNote:
      "Verified client exchange. Un-repaired original internals; optional imported internal Bluetooth kit installed only on request.",
    warranty: "1-Month AmpNxt Tested Warranty",
    panIndiaDelivery: true,
    demoAvailable: true,
    featured: true,
  },
  {
    id: "yamaha-rx-v6a-new",
    name: "Yamaha RX-V6A 7.2-Ch Dolby Atmos AV Receiver",
    brand: "Yamaha",
    category: "amplifiers",
    condition: "Brand New",
    status: "In Stock",
    priceLabel: "Request Official Quote",
    shortSpec: "7.2 Ch • 100W/ch • Dolby Atmos Height Virtualization • MusicCast",
    specs: [
      "7.2 channel cinema DSP 3D with 100W/ch (8 Ohm)",
      "YPAO R.S.C. multi-point acoustic calibration",
      "HDMI 2.1 eARC, 4K/120Hz & MusicCast multi-room",
      "Sealed box with full consultation & Mumbai installation option",
    ],
    conditionNote:
      "Brand new authorized unit with impedance matching guidance for your existing or new speakers.",
    warranty: "Manufacturer Warranty + AmpNxt Setup Support",
    panIndiaDelivery: true,
    demoAvailable: true,
    featured: true,
  },
  {
    id: "nad-c368-stereo",
    name: "NAD C 368 Hybrid Digital DAC Stereo Amplifier",
    brand: "NAD",
    category: "amplifiers",
    condition: "Tested Pre-Owned",
    status: "In Stock",
    priceLabel: "Enquire for Stock Price",
    shortSpec: "2×80W Continuous • Built-in Phono & DAC • BluOS Ready",
    specs: [
      "80W per channel continuous power into 8 or 4 Ohms",
      "MM Phono stage for turntables + dual optical/coax DAC",
      "MDC modular slots for future BluOS / HDMI upgrades",
      "Zero-distortion bench verification completed",
    ],
    conditionNote:
      "Mint acoustic condition from audiophile exchange. Unopened chassis, full channel balance verified.",
    warranty: "1-Month AmpNxt Tested Warranty",
    panIndiaDelivery: true,
    demoAvailable: true,
    featured: true,
  },
  {
    id: "denon-dht-s517-soundbar",
    name: "Denon DHT-S517 3.1.2 Dolby Atmos Soundbar",
    brand: "Denon",
    category: "soundbars",
    condition: "Brand New",
    status: "In Stock",
    priceLabel: "Request Official Quote",
    shortSpec: "3.1.2 Ch • Up-firing Atmos Drivers • Wireless Subwoofer",
    specs: [
      "Dedicated left, center, right & dual up-firing Atmos speakers",
      "Wireless subwoofer for deep, clean low-frequency punch",
      "HDMI eARC single-cable TV connection + Pure Mode",
      "Ideal for minimalist apartments without rear speaker wiring",
    ],
    conditionNote:
      "Brand new unit. Live listening comparison available against discrete 5.1 packages.",
    warranty: "Manufacturer Warranty",
    panIndiaDelivery: true,
    demoAvailable: true,
  },
  {
    id: "jbl-bar-1000-atmos",
    name: "JBL Bar 1000 7.1.4 True Dolby Atmos Soundbar",
    brand: "JBL",
    category: "soundbars",
    condition: "Brand New",
    status: "In Stock",
    priceLabel: "Request Official Quote",
    shortSpec: "7.1.4 Ch • Detachable Wireless Surrounds • 10\" Subwoofer",
    specs: [
      "Battery-powered detachable wireless surround speakers",
      "880W total system output with 10-inch wireless sub",
      "MultiBeam & PureVoice dialogue enhancement",
      "Room calibration tailored for modern living spaces",
    ],
    conditionNote: "Brand new boxed unit with Mumbai wall-mount setup option.",
    warranty: "Manufacturer Warranty",
    panIndiaDelivery: true,
    demoAvailable: false,
  },
  {
    id: "kef-q550-floorstanders",
    name: "KEF Q550 Uni-Q Floorstanding Speaker Pair",
    brand: "KEF",
    category: "speakers",
    condition: "Brand New",
    status: "In Stock",
    priceLabel: "Request Pair Quote",
    shortSpec: "2.5-Way • Uni-Q Driver Array • 8 Ohm • 130W Recommended",
    specs: [
      "Signature KEF Uni-Q point-source dispersion for wide sweet spot",
      "130mm aluminum bass driver + dual ABR passive radiators",
      "Effortless pairing with Marantz, Denon & NAD amplifiers",
      "Available in Satin White and Satin Black architectural finishes",
    ],
    conditionNote:
      "Brand new pair. Includes room-placement and amplifier impedance matching consultation.",
    warranty: "Manufacturer Warranty",
    panIndiaDelivery: true,
    demoAvailable: true,
  },
  {
    id: "jbl-stage-atmos-512",
    name: "5.1.2 Curated Dolby Atmos Speaker Package",
    brand: "JBL",
    category: "speakers",
    condition: "Brand New",
    status: "Live Demo Ready",
    priceLabel: "Custom Bundle Quote",
    shortSpec: "5.1.2 System • Towers + Center + Surrounds + Height + 10\" Sub",
    specs: [
      "Matched timbre across Front L/R, Center, Surrounds & Atmos Heights",
      "Active 10-inch / 12-inch subwoofer tuned for room size",
      "Engineered for 150–350 sq. ft. Mumbai living rooms & media rooms",
      "Includes wiring plan & acoustic calibration option",
    ],
    conditionNote:
      "Customizable package paired with Denon, Marantz, or Yamaha AVRs.",
    warranty: "Manufacturer Warranty + AmpNxt Calibration",
    panIndiaDelivery: true,
    demoAvailable: true,
  },
  {
    id: "benq-tk700-4k-projector",
    name: "4K HDR Short-Throw Home Cinema Projector",
    brand: "BenQ",
    category: "projectors",
    condition: "Brand New",
    status: "In Stock",
    priceLabel: "Request Cinema Quote",
    shortSpec: "True 4K UHD • 3200 ANSI Lumens • Low Latency • HDR10",
    specs: [
      "True 4K UHD (3840×2160) razor-sharp 100\"–150\" cinema projection",
      "High brightness suited for ambient-lit living rooms & dark theatres",
      "Dual HDMI with eARC audio return to your AV receiver",
      "Pairable with ALR or motorized tensioned projection screens",
    ],
    conditionNote:
      "Brand new cinema unit with throw-distance calculation for your exact room dimensions.",
    warranty: "Manufacturer Warranty + Installation Planning",
    panIndiaDelivery: true,
    demoAvailable: false,
  },
  {
    id: "marantz-pm6007-sold",
    name: "Marantz PM6007 Integrated Stereo Amplifier",
    brand: "Marantz",
    category: "amplifiers",
    condition: "Tested Pre-Owned",
    status: "Sold",
    priceLabel: "Sold • Request Similar",
    shortSpec: "2×45W (8 Ohm) • AK4490 DAC • Toroidal Transformer",
    specs: [
      "Current feedback amplifier with toroidal power transformer",
      "Integrated high-res DAC (Optical/Coax) + MM Phono input",
      "Subwoofer pre-out for 2.1 audiophile listening",
      "Delivered via boxed courier to Pune with video demo",
    ],
    conditionNote:
      "Recently sold after live demo. Message us on WhatsApp to reserve the next incoming unit.",
    warranty: "1-Month AmpNxt Tested Warranty",
    panIndiaDelivery: true,
    demoAvailable: false,
  },
];
