import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'mri-msct',
    titleRu: 'МРТ / МСКТ',
    titleUz: 'MRT / MSKT',
    descriptionRu: 'Диагностика МРТ и МСКТ',
    descriptionUz: 'MRT va MSKT diagnostikasi',
    icon: 'scan',
    available247: false,
  },
  {
    id: 'consultations',
    titleRu: 'Консультации',
    titleUz: 'Konsultatsiyalar',
    descriptionRu: 'Консультации специалистов',
    descriptionUz: 'Mutaxassislar konsultatsiyasi',
    icon: 'consultation',
  },
  {
    id: 'laboratory',
    titleRu: 'Лаборатория',
    titleUz: 'Laboratoriya',
    descriptionRu: 'Лабораторные исследования',
    descriptionUz: 'Laboratoriya tadqiqotlari',
    icon: 'lab',
  },
];
