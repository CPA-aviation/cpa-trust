/**
 * Data and transparency schema for the Gau Seva initiative of Santosh Arora Trust.
 */

export interface GauSevaPillar {
  number: string;
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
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

export const GAU_SEVA_PILLARS: readonly GauSevaPillar[] = [
  {
    number: "01",
    id: "rescue-protection",
    title: "Rescue & Protection",
    description:
      "Providing safety, warmth, and dignified shelter to abandoned and vulnerable cows.",
    imageSrc: "/images/gau-seva/gau-shelter-protection.jpg",
    imageAlt:
      "Rescued Indian cows resting peacefully under a clean shaded shelter surrounded by trees",
  },
  {
    number: "02",
    id: "food-nourishment",
    title: "Food & Nourishment",
    description:
      "Ensuring fresh green fodder, clean drinking water, and daily nutrition.",
    imageSrc: "/images/gau-seva/gau-community-seva.jpg",
    imageAlt:
      "Caretakers serving fresh green fodder and clean drinking water along a feeding trough in morning sunlight",
  },
  {
    number: "03",
    id: "veterinary-medical-care",
    title: "Veterinary & Medical Care",
    description:
      "Supporting timely medical treatment and recovery for sick and injured cattle.",
    imageSrc: "/images/gau-seva/gau-veterinary-care.jpg",
    imageAlt:
      "Indian veterinarian gently examining an indigenous white cow inside a bright animal care clinic",
  },
  {
    number: "04",
    id: "orphaned-calf-care",
    title: "Orphaned Calf Care",
    description:
      "Providing milk, nourishment, and gentle care for young and orphaned calves.",
    imageSrc: "/images/gau-seva/gau-calf-care.jpg",
    imageAlt:
      "Caretaker gently bottle-feeding milk to a young brown-and-white calf in a sunlit straw enclosure",
  },
  {
    number: "05",
    id: "shelter-rehabilitation",
    title: "Shelter & Rehabilitation",
    description:
      "Offering calm, cushioned resting grounds where elderly and recovering cows live in peace.",
    imageSrc: "/images/gau-seva/gau-rehabilitation.jpg",
    imageAlt:
      "Elderly and recovering indigenous cows resting comfortably on soft sand and straw in warm golden light",
  },
  {
    number: "06",
    id: "emergency-rescue",
    title: "Emergency Rescue & Aid",
    description:
      "Supporting rapid emergency transport and first-aid for injured cows in distress.",
    imageSrc: "/images/gau-seva/ambulance-rescue.jpg",
    imageAlt:
      "Animal welfare caretakers with a rescue van gently tending to an indigenous cow in a shaded courtyard",
  },
] as const;

/**
 * Verified financial records for Gau Seva.
 * Intentionally empty until audited records are finalised by the Trust.
 */
export const GAU_SEVA_CONTRIBUTION_RECORDS: readonly ContributionRecord[] = [];
