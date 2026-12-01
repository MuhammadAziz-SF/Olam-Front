import type { Location } from '../types';

export const locations: Location[] = [
  {
    id: 'uchtepa',
    nameRu: 'Учтепа',
    nameUz: 'Uchtepa',
    address: 'Uchtepa tumani, Katta Qani ko‘chasi, 37A',
    phones: ['+998 71 272 99 55', '+998 71 272 50 02'],
  },
];

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function mapHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, Tashkent, Uzbekistan`)}`;
}
