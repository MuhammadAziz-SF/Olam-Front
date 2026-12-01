import type { ApiDoctor, ApiService, ApiSpecialty, ApiFaq } from '../types/api';

// Adapt backend single-language types to frontend bilingual types

export function adaptDoctor(api: ApiDoctor) {
  const fullName = [api.firstName, api.lastName].filter(Boolean).join(' ');

  return {
    ...api,
    nameRu: fullName,
    nameUz: fullName, // TODO: Add Uzbek translation
    specialtyRu: api.primarySpecialty?.name || '',
    specialtyUz: api.primarySpecialty?.nameUz || api.primarySpecialty?.name || '',
    experience: api.experienceYears,
    rating: 4.8, // Default rating until backend adds ratings
    consultationPrice: api.consultationPriceFrom,
  };
}

export function adaptService(api: ApiService) {
  return {
    ...api,
    titleRu: api.name,
    titleUz: api.nameUz || api.name,
    descriptionRu: api.shortDescription || '',
    descriptionUz: api.shortDescriptionUz || api.shortDescription || '',
    icon: 'default',
    available247: api.badgeTag === '24/7',
  };
}

export function adaptSpecialty(api: ApiSpecialty) {
  return {
    id: api.id,
    slug: api.slug,
    nameRu: api.name,
    nameUz: api.nameUz || api.name,
    group: api.group,
    icon: api.icon,
    order: api.order,
  };
}

export function adaptFaq(api: ApiFaq) {
  return {
    id: api.id,
    questionRu: api.question,
    questionUz: api.questionUz || api.question,
    answerRu: api.answer,
    answerUz: api.answerUz || api.answer,
    order: api.order,
    contextType: api.contextType,
    contextId: api.contextId,
  };
}
