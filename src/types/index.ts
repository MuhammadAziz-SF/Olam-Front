export type Language = 'ru' | 'uz';

export interface Service {
  id: string;
  titleRu: string;
  titleUz: string;
  descriptionRu: string;
  descriptionUz: string;
  icon: string;
  available247?: boolean;
}

export interface Location {
  id: string;
  nameRu: string;
  nameUz: string;
  address: string;
  phones: string[];
  imageUrl?: string;
}

export interface NavItem {
  labelRu: string;
  labelUz: string;
  href: string;
  hasDropdown?: boolean;
}
