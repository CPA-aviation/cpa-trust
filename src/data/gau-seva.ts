/**
 * Verified data, imagery, and transparency schema for the Gau Seva initiative.
 * Santosh Arora Trust provides financial support to Shri Mataji Gaushala,
 * an independent charitable institution in Barsana, Mathura, Uttar Pradesh.
 */

export interface GaushalaStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface GaushalaServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  detail: string;
  imageSrc: string;
  imageAlt: string;
  imageCredit: string;
}

export type GalleryCategory =
  | "All"
  | "Cows & Calves"
  | "Care & Feeding"
  | "Medical & Rescue"
  | "Aerial & Campus";

export interface GauSevaGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  imageSrc: string;
  imageAlt: string;
  credit: string;
  aspectClass: string;
}

export interface ContributionDocument {
  label: string;
  url: string;
}

export interface ContributionRecord {
  id: string;
  contributionDate: string;
  financialYear: string;
  amount: string;
  purpose: string;
  acknowledgementReceiptUrl?: string;
  supportingDocuments?: readonly ContributionDocument[];
}

export const SHRI_MATAJI_GAUSHALA = {
  name: "Shri Mataji Gaushala",
  parentTrust: "Shri Maan Mandir Sewa Sansthan Trust",
  founder: "Padmashri Param Pujya Shri Ramesh Babaji Maharaj",
  foundedYear: "2007",
  locationShort: "Barsana, Mathura, Uttar Pradesh, India",
  addressLines: [
    "Shri Mataji Gaushala (A unit of Shri Maan Mandir Sewa Sansthan)",
    "Gahavarvan, Barsana, District Mathura",
    "Uttar Pradesh – 281405, India",
  ] as const,
  officialWebsite: "https://www.matajigaushala.org/",
  phones: ["+91 99273 38666", "+91 99271 94000", "+91 99279 16699"] as const,
  email: "info@matajigaushala.org",
  googleMapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Shri+Mataji+Gaushala+Barsana+Mathura+Uttar+Pradesh+281405",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Shri+Mataji+Gaushala,+Barsana,+Mathura,+Uttar+Pradesh+281405,+India&t=&z=14&ie=UTF8&iwloc=&output=embed",
} as const;

/**
 * Verified scale figures reported by Shri Mataji Gaushala.
 * Always attributed strictly to Shri Mataji Gaushala — never to Santosh Arora Trust individually.
 */
export const GAUSHALA_STATS: readonly GaushalaStat[] = [
  {
    id: "cows-nurtured",
    value: 60000,
    suffix: "+",
    label: "Cows & Calves Sheltered",
    detail: "Indigenous, rescued, elderly, and injured cattle cared for at the sanctuary",
  },
  {
    id: "sanctuary-acres",
    value: 170,
    suffix: " Acres",
    label: "Sanctuary Campus",
    detail: "Dedicated grazing, shelter, fodder, and rehabilitation grounds in Barsana",
  },
  {
    id: "shelter-sheds",
    value: 58,
    suffix: "",
    label: "Feeding & Shelter Sheds",
    detail: "Covered sheds protecting the herd across summers, monsoons, and winters",
  },
  {
    id: "caretakers",
    value: 500,
    suffix: "+",
    label: "Dedicated Caretakers",
    detail: "Full-time animal caretakers, veterinary staff, and daily seva workers",
  },
] as const;

export const AERIAL_CAMPUS_VIEWS = [
  {
    id: "aerial-sanctuary",
    title: "Shelter Sheds Along the Barsana Hills",
    caption:
      "Aerial view of Shri Mataji Gaushala's covered shelter sheds and open enclosures nestled beside the green hills of Barsana.",
    imageSrc: "/images/gau-seva/aerial-sanctuary.jpg",
    imageAlt:
      "Aerial photograph of Shri Mataji Gaushala showing rows of covered shelter sheds and open cow yards against the green hills of Barsana",
    credit: "Photo courtesy of Shri Mataji Gaushala (matajigaushala.org)",
  },
  {
    id: "aerial-campus-barsana",
    title: "170-Acre Braj Sanctuary Panorama",
    caption:
      "Wide aerial perspective across the Gaushala campus, open cattle courtyards, and surrounding Braj landscape with Barsana in the distance.",
    imageSrc: "/images/gau-seva/aerial-campus-barsana.jpg",
    imageAlt:
      "Wide aerial panorama of Shri Mataji Gaushala campus, cattle yards, fodder buildings, and Barsana hilltop in Mathura, Uttar Pradesh",
    credit: "Photo courtesy of Shri Mataji Gaushala (matajigaushala.org)",
  },
  {
    id: "aerial-fodder-sheds",
    title: "Fodder Storage & Feeding Infrastructure",
    caption:
      "Dedicated arched fodder storage halls and feeding bays built to sustain tens of thousands of cows through every season.",
    imageSrc: "/images/gau-seva/aerial-fodder-sheds.jpg",
    imageAlt:
      "Aerial photograph of Shri Mataji Gaushala arched fodder storage halls and feeding sheds surrounded by green agricultural fields",
    credit: "Photo courtesy of Shri Mataji Gaushala (matajigaushala.org)",
  },
] as const;

export const GAUSHALA_SERVICES: readonly GaushalaServiceItem[] = [
  {
    number: "01",
    id: "rescue-protection",
    title: "Rescue & Protection",
    description:
      "Providing safety and shelter to abandoned and vulnerable cows.",
    detail:
      "Rescuing distressed, stray, and endangered indigenous cattle and giving them lifelong protection in a peaceful, non-commercial sanctuary.",
    imageSrc: "/images/gau-seva/herd-barsana.jpg",
    imageAlt:
      "Thousands of protected indigenous cows gathered safely across the open hillside grounds of Shri Mataji Gaushala in Barsana",
    imageCredit: "Shri Mataji Gaushala",
  },
  {
    number: "02",
    id: "food-nourishment",
    title: "Food & Nourishment",
    description:
      "Providing fodder, nutrition and essential daily care.",
    detail:
      "Supplying fresh green fodder, dry roughage, clean drinking water, and balanced nutrition daily across 58 covered feeding sheds.",
    imageSrc: "/images/gau-seva/green-fodder-feeding.jpg",
    imageAlt:
      "Indigenous brown cows eating fresh chopped green fodder along a clean feeding trough inside Shri Mataji Gaushala",
    imageCredit: "Shri Mataji Gaushala",
  },
  {
    number: "03",
    id: "veterinary-medical-care",
    title: "Veterinary & Medical Care",
    description:
      "Providing treatment and rehabilitation for sick and injured cows.",
    detail:
      "Operating a free on-site veterinary hospital equipped with diagnostics, surgical theatres, and recovery wards for injured and ailing cattle.",
    imageSrc: "/images/gau-seva/veterinary-care.jpg",
    imageAlt:
      "Veterinary surgeons performing medical surgery for an injured cow inside the free veterinary hospital at Shri Mataji Gaushala",
    imageCredit: "Shri Mataji Gaushala",
  },
  {
    number: "04",
    id: "orphaned-calf-care",
    title: "Orphaned Calf Care",
    description:
      "Providing milk, nutrition and compassionate care to orphaned calves.",
    detail:
      "Dedicated caretakers hand-feed and monitor newborn and orphaned calves with milk, warmth, and protective nursery enclosures.",
    imageSrc: "/images/gau-seva/orphaned-calf-care.jpg",
    imageAlt:
      "Caretaker gently bottle-feeding milk to two young orphaned calves at Shri Mataji Gaushala",
    imageCredit: "Shri Mataji Gaushala",
  },
  {
    number: "05",
    id: "shelter-rehabilitation",
    title: "Shelter & Rehabilitation",
    description:
      "Providing a safe environment for rescued animals.",
    detail:
      "Specially managed enclosures and shaded resting yards designed for elderly, blind, disabled, and recovering cows to live in dignity.",
    imageSrc: "/images/gau-seva/golden-hour-shelter.jpg",
    imageAlt:
      "White indigenous cow standing peacefully in golden sunlight before the spacious covered shelter sheds of Shri Mataji Gaushala",
    imageCredit: "Shri Mataji Gaushala",
  },
  {
    number: "06",
    id: "emergency-ambulance",
    title: "Emergency Ambulance Services",
    description:
      "Providing emergency assistance to animals requiring medical attention.",
    detail:
      "Round-the-clock rescue ambulance teams respond to road accidents and distress calls, safely transporting injured cattle to the veterinary hospital.",
    imageSrc: "/images/gau-seva/ambulance-rescue.jpg",
    imageAlt:
      "Veterinary rescue ambulance and caretakers attending gently to an indigenous cow beside a shaded North Indian sanctuary yard",
    imageCredit: "Illustrative editorial photography",
  },
] as const;

export const GAU_SEVA_GALLERY_PHOTOS: readonly GauSevaGalleryPhoto[] = [
  {
    id: "gal-calves-resting",
    title: "Young Calves Resting Together",
    caption: "Rescued calves resting in a protected sunlit enclosure.",
    category: "Cows & Calves",
    imageSrc: "/images/gau-seva/calves-resting.jpg",
    imageAlt:
      "Group of young indigenous calves resting peacefully together in morning sunlight at Shri Mataji Gaushala",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-caretaker-feeding-ward",
    title: "Caretaker Serving Special-Needs Cows",
    caption: "Seva staff hand-feeding recovering cows on soft sand bedding.",
    category: "Care & Feeding",
    imageSrc: "/images/gau-seva/caretaker-feeding-ward.jpg",
    imageAlt:
      "Caretaker carrying a feed basin to nourish a recovering cow inside a shaded sand-bedded shelter at Shri Mataji Gaushala",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[3/2]",
  },
  {
    id: "gal-hospital-xray",
    title: "On-Site Veterinary Diagnostics",
    caption: "Free X-ray and diagnostic care inside the Gaushala hospital.",
    category: "Medical & Rescue",
    imageSrc: "/images/gau-seva/hospital-xray-room.jpg",
    imageAlt:
      "Veterinary team inside the free X-ray and diagnostic room with a calf on the examination table at Shri Mataji Gaushala",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-aerial-enclosures",
    title: "Sanctuary Enclosures & Care Blocks",
    caption: "Overhead view of shelter courtyards and green campus grounds.",
    category: "Aerial & Campus",
    imageSrc: "/images/gau-seva/aerial-enclosures.jpg",
    imageAlt:
      "Aerial view of Shri Mataji Gaushala enclosures, open yards, and care buildings in Barsana",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "gal-veterinary-field-care",
    title: "Hands-On Medical Care",
    caption: "Veterinary caregivers gently treating an injured cow in the sand ward.",
    category: "Medical & Rescue",
    imageSrc: "/images/gau-seva/veterinary-field-care.jpg",
    imageAlt:
      "Veterinary doctors and caretakers gently treating a cow resting on soft sand inside Shri Mataji Gaushala",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-herd-sunlight",
    title: "Herd Beneath the Barsana Hills",
    caption: "Protected cows resting in warm sunlight along the hillside.",
    category: "Cows & Calves",
    imageSrc: "/images/gau-seva/herd-sunlight.jpg",
    imageAlt:
      "Herd of indigenous cows resting in warm sunlight beside the hillside at Shri Mataji Gaushala",
    credit: "Shri Mataji Gaushala",
    aspectClass: "aspect-[3/2]",
  },
] as const;

/**
 * Verified financial contribution ledger for Gau Seva.
 * Intentionally empty until verified receipts and dates are provided by the Trust.
 * ContributionLedger stays hidden when this array is empty.
 */
export const GAU_SEVA_CONTRIBUTION_RECORDS: readonly ContributionRecord[] = [];
