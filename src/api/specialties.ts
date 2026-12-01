import apiClient from './client';
import type { ApiSpecialty } from '../types/api';

export const fetchSpecialties = async (params?: {
  group?: 'common' | 'women_health' | 'children' | 'surgery_diagnostics';
}): Promise<ApiSpecialty[]> => {
  const { data } = await apiClient.get<ApiSpecialty[]>('/specialties', { params });
  return data;
};

export const fetchSpecialty = async (slug: string): Promise<ApiSpecialty> => {
  const { data } = await apiClient.get<ApiSpecialty>(`/specialties/${slug}`);
  return data;
};
