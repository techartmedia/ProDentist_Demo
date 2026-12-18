export interface TreatmentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  duration: string;
  iconName: 'implant' | 'rct' | 'whitening' | 'cleaning' | 'ortho' | 'family';
}

export interface ReviewItem {
  id: string;
  name: string;
  timeAgo: string;
  treatment: string;
  quote: string;
  rating: number;
}

export interface HoursRow {
  day: string;
  hours: string;
  isOpen: boolean;
}

export const CLINIC_INFO = {
  brandShort: 'Pro Dentist',
  brandFull: 'Pro Dentist Dental Care and Implant Centre',
  tagline: 'The Art of Creating Smiles',
  doctorName: 'Dr. Pooja Jagtap Chavan',
  doctorRole: 'Lead Dental Surgeon & Implantologist',
  phoneDisplay: '072767 84546',
  phoneHref: 'tel:+917276784546',
  whatsappHref:
    'https://wa.me/917276784546?text=Hello%20Pro%20Dentist%20Dental%20Care%20%26%20Implant%20Centre%2C%20I%20would%20like%20to%20schedule%20an%20appointment%20with%20Dr.%20Pooja%20Jagtap%20Chavan.',
  mapsLink: 'https://share.google/taKAx3wVuVPSHVyu3',
  plusCode: 'WQXF+2W Nashik, Maharashtra',
  addressLine1: 'Shop No. 208, Silicon Business Centre',
  addressLine2: 'Indiranagar Pathardi Rd, near Parksyde Business Avenue',
  addressLine3: 'Pandav Nagari, Pathardi Phata, Nashik, Maharashtra 422009',
  rating: '5.0',
  reviewCount: 33,
  description:
    'Pro Dentist Dental Care and Implant Centre in Pathardi Phata, Nashik is a modern, women-owned dental clinic specializing in advanced implant dentistry, painless root canal care, and gentle family oral healthcare.',
};

export const CLINIC_HOURS: HoursRow[] = [
  { day: 'Monday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Tuesday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Wednesday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Thursday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Friday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Saturday', hours: '10:00 AM – 8:00 PM', isOpen: true },
  { day: 'Sunday', hours: 'Closed', isOpen: false },
];

export const PATIENT_TAGS: { label: string; count: number }[] = [
  { label: 'Painless treatment', count: 6 },
  { label: 'Clear explanations', count: 6 },
  { label: 'Knowledgeable doctor', count: 5 },
  { label: 'Top-notch dental care', count: 4 },
  { label: 'Polite staff', count: 4 },
  { label: 'Latest technology', count: 2 },
  { label: 'Gentle approach', count: 2 },
  { label: 'Pleasant atmosphere', count: 2 },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    subtitle: 'Permanent Tooth Replacement',
    description:
      'Precision-guided titanium implants and natural porcelain crowns engineered to restore natural chewing strength, bone stability, and aesthetics.',
    highlights: ['Single & full-arch restoration', 'Custom shade-matched crowns', 'Digital planning & sterile protocol'],
    duration: 'Consultation & staged care',
    iconName: 'implant',
  },
  {
    id: 'rct',
    title: 'Painless Root Canal (RCT)',
    subtitle: 'Gentle Endodontic Relief',
    description:
      'Modern rotary endodontics with thorough local anesthesia and clear step-by-step guidance—trusted by patients of all ages, including senior citizens.',
    highlights: ['Comfort-first painless anesthesia', 'Rotary instrumentation & precision', 'Protective crown reinforcement'],
    duration: '45–60 min per sitting',
    iconName: 'rct',
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    subtitle: 'VITA Shade Enhancement',
    description:
      'Safe, clinically monitored in-clinic brightening calibrated with VITA shade guides (e.g., lifting from A3.5 to A2) with minimal sensitivity.',
    highlights: ['Visible shade lift in one visit', 'Enamel-safe desensitizing care', 'Before & after shade tracking'],
    duration: '45 min session',
    iconName: 'whitening',
  },
  {
    id: 'cleaning',
    title: 'Scaling & Tooth-Colored Fillings',
    subtitle: 'Preventive & Restorative Care',
    description:
      'Ultrasonic plaque and tartar removal paired with seamless composite fillings that match your natural tooth enamel for lasting oral health.',
    highlights: ['Ultrasonic gentle scaling', 'Mercury-free composite fillings', 'Gum health & stain removal'],
    duration: '30–45 min visit',
    iconName: 'cleaning',
  },
  {
    id: 'ortho',
    title: 'Orthodontics & Smile Design',
    subtitle: 'Alignment & Aesthetic Harmony',
    description:
      'Structured orthodontic alignment and restorative smile enhancements tailored to facial balance, bite comfort, and long-term confidence.',
    highlights: ['Braces & aligner consultations', 'Space & bite correction', 'Progress-tracked smile plans'],
    duration: 'Custom treatment plan',
    iconName: 'ortho',
  },
  {
    id: 'family',
    title: 'Senior & Family Dentistry',
    subtitle: 'Compassionate Multi-Gen Care',
    description:
      'Calm, unhurried appointments designed around patient comfort—from first pediatric checkups to careful geriatric dental procedures.',
    highlights: ['Unhurried clear explanations', 'Senior-friendly gentle approach', 'Sterile, calming clinical suite'],
    duration: '30 min checkup',
    iconName: 'family',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-namita',
    name: 'Namita Wankhede',
    timeAgo: 'Google Review',
    treatment: 'Teeth Whitening',
    quote:
      'I had a great experience with teeth whitening treatment at Pro Dentist Dental Care and Implant Centre. Dr. Pooja was professional, gentle, and explained everything clearly. The procedure was quick and painless and the results were impressive.',
    rating: 5,
  },
  {
    id: 'rev-vijay',
    name: 'Vijay Bhagoliwal',
    timeAgo: 'Google Review',
    treatment: 'Root Canal Treatment (Senior Care)',
    quote:
      'My father (94 years of age) underwent two root canal treatments and they were done very well and in a professional manner. The doctor explained the line of treatment in detail and carried out the procedures smoothly.',
    rating: 5,
  },
  {
    id: 'rev-meghna',
    name: 'Meghna Jogdiya',
    timeAgo: 'Google Review',
    treatment: 'Teeth Cleaning & Fillings',
    quote:
      'I am completely satisfied with my treatment—teeth cleaning and two fillings done here. Dr. Pooja completed my treatment very well, is very polite, and provided all necessary information.',
    rating: 5,
  },
  {
    id: 'rev-aisha',
    name: 'Aisha Khanna',
    timeAgo: 'Google Review',
    treatment: 'Dental Consultation',
    quote:
      'A truly wonderful experience. Dr. Pooja is incredibly professional yet so comforting. The clinic has a very pleasant and hygienic atmosphere.',
    rating: 5,
  },
  {
    id: 'rev-sunaina',
    name: 'Sunaina',
    timeAgo: 'Google Review',
    treatment: 'Dental Care',
    quote:
      'Very good experience at Pro Dentist Dental Care. Dr. Pooja is very caring and made me feel comfortable throughout the visit. Highly recommended!',
    rating: 5,
  },
];

export const CLINIC_HIGHLIGHTS = [
  { label: 'Women-Owned Clinic', detail: 'Compassionate, detail-oriented leadership by Dr. Pooja Jagtap Chavan' },
  { label: 'Free On-Site Parking', detail: 'Convenient parking inside Silicon Business Centre, Pathardi Phata' },
  { label: 'NFC & Digital Payments', detail: 'Seamless contactless UPI, cards, and NFC mobile payments accepted' },
  { label: 'Advanced Equipment', detail: 'Modern dental chair unit, digital monitoring, and strict sterilization' },
];
