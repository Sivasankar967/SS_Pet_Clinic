export type RoutePath =
  | '/'
  | '/worlds/paw-kingdom'
  | '/worlds/whisker-garden'
  | '/worlds/feather-paradise'
  | '/services'
  | '/booking'
  | '/store'
  | '/membership'
  | '/passport'
  | '/community'
  | '/knowledge';

export type Species = 'dog' | 'cat' | 'bird';

export type WorldSlug = 'paw-kingdom' | 'whisker-garden' | 'feather-paradise';

export interface AnimalWorldData {
  slug: WorldSlug;
  route: RoutePath;
  species: Species;
  name: string;
  tagline: string;
  companionName: string;
  companionBreed: string;
  subtitle: string;
  description: string;
  accentHex: string;
  softHex: string;
  deepHex: string;
  envBg: string;
  leadVet: string;
  leadVetRole: string;
  actions: { id: string; label: string; caption: string }[];
  services: {
    title: string;
    price: number;
    duration: string;
    summary: string;
  }[];
  checklists: string[];
  popularBreeds: string[];
  stats: { label: string; value: string }[];
}

export interface InteractiveService {
  id: 'consultation' | 'vaccination' | 'grooming' | 'nutrition' | 'emergency';
  objectName: string;
  title: string;
  price: number;
  duration: string;
  accentHex: string;
  tagline: string;
  description: string;
  includes: string[];
  specialist: string;
  speciesNote: string;
}

export interface VetDoctor {
  id: string;
  name: string;
  role: string;
  specialty: Species | 'all';
  experience: string;
  languages: string;
  clinic: string;
  initials: string;
  accentHex: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'Dogs' | 'Cats' | 'Birds' | 'Pharmacy' | 'Grooming' | 'Treats';
  species: Species | 'all';
  price: number;
  mrp?: number;
  weight: string;
  rating: number;
  reviews: number;
  badge?: string;
  accentHex: string;
  description: string;
  highlights: string[];
}

export interface MembershipTier {
  id: 'essential' | 'signature' | 'royal';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  accentHex: string;
  popular?: boolean;
  petLimit: string;
  annualSavingsEst: number;
  features: string[];
}

export interface PetProfile {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: string;
  weightKg: number;
  weightHistory: { month: string; kg: number }[];
  bloodGroup: string;
  microchipId: string;
  ownerName: string;
  ownerPhone: string;
  city: string;
  allergies: string;
  vaccines: {
    name: string;
    dueDate: string;
    status: 'Up to Date' | 'Due Soon' | 'Completed';
  }[];
  passportNumber: string;
}

export interface AppointmentRecord {
  id: string;
  petName: string;
  species: Species;
  serviceId: string;
  serviceTitle: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  ownerName: string;
  phone: string;
  city: string;
  notes: string;
  whatsappUpdates: boolean;
  fee: number;
  status: 'Confirmed' | 'Completed';
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  city: string;
  status: 'Processing' | 'Packed' | 'Delivered';
}

export interface CartItem {
  product: StoreProduct;
  qty: number;
}

export interface BloodDonor {
  id: string;
  petName: string;
  species: Species;
  breed: string;
  bloodType: string;
  city: string;
  area: string;
  weightKg: number;
  lastDonated: string;
  contactMasked: string;
  verified: boolean;
}

export interface LostFoundPost {
  id: string;
  type: 'Lost' | 'Found';
  petName: string;
  species: Species;
  breed: string;
  area: string;
  city: string;
  date: string;
  summary: string;
  contact: string;
  resolved?: boolean;
}

export interface AdoptionPet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: string;
  city: string;
  temperament: string[];
  story: string;
  vaccinated: boolean;
  neutered: boolean;
}

export interface EncyclopediaEntry {
  id: string;
  name: string;
  species: Species;
  origin: string;
  lifespan: string;
  climateFit: string;
  energyLevel: 'Low' | 'Moderate' | 'High';
  grooming: string;
  diet: string;
  commonWatchouts: string;
  summary: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Monsoon Care' | 'Nutrition' | 'Avian Health' | 'Senior Care' | 'Preventive';
  readTime: string;
  author: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
}

export interface Testimonial {
  id: string;
  parentName: string;
  petDetail: string;
  species: Species;
  city: string;
  quote: string;
  rating: number;
}
