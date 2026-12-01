// Backend API response types

export interface ApiSpecialty {
  id: string;
  slug: string;
  name: string;
  nameUz?: string;
  group: 'common' | 'women_health' | 'children' | 'surgery_diagnostics';
  icon?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiDoctor {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  photoUrl?: string;
  primarySpecialtyId: string;
  primarySpecialty?: ApiSpecialty;
  specialties: ApiSpecialty[];
  experienceYears: number;
  educationLevel: string;
  languages: string[];
  about?: string;
  aboutUz?: string;
  consultationPriceFrom?: number;
  workDays: string;
  workHours: string | { from: string; to: string };
  education: Array<{
    institution: string;
    degree: string;
    year: number;
  }>;
  symptomsTreated: Array<string | { symptom: string }>;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiServiceCategory {
  id: string;
  parentId?: string;
  name: string;
  nameUz?: string;
  slug: string;
  icon?: string;
  order: number;
  isActive: boolean;
  children?: ApiServiceCategory[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiService {
  id: string;
  slug: string;
  categoryId: string;
  category?: ApiServiceCategory;
  name: string;
  nameUz?: string;
  badgeTag?: string;
  badgeTagUz?: string;
  shortDescription?: string;
  shortDescriptionUz?: string;
  fullDescription?: string;
  fullDescriptionUz?: string;
  whoNeedsIt?: string;
  whoNeedsItUz?: string;
  imageUrl?: string;
  priceFrom?: number;
  audience: 'adults' | 'children' | 'both';
  priceOptions?: Array<{
    label?: string;
    name?: string;
    price: number;
  }>;
  indications?: Array<string | { text: string }>;
  processSteps?: Array<{
    title: string;
    step?: string;
    description: string;
  }>;
  preparation?: string[];
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiFaq {
  id: string;
  contextType: 'home' | 'service' | 'doctor' | 'contacts';
  contextId?: string;
  question: string;
  questionUz?: string;
  answer: string;
  answerUz?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiSiteSetting {
  key: string;
  value: unknown; // JSONB
}
