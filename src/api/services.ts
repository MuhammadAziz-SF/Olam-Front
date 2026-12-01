import apiClient from './client';
import type { ApiService } from '../types/api';

export const fetchServices = async (params?: {
  category?: string;
  audience?: 'adults' | 'children' | 'both';
}): Promise<ApiService[]> => {
  const { data } = await apiClient.get<ApiService[]>('/services', { params });
  return data;
};

export const fetchService = async (slug: string): Promise<ApiService> => {
  const { data } = await apiClient.get<ApiService>(`/services/${slug}`);
  return data;
};
