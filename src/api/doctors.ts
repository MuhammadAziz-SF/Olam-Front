import apiClient from './client';
import type { ApiDoctor } from '../types/api';

export const fetchDoctors = async (params?: {
  specialty?: string;
  search?: string;
}): Promise<ApiDoctor[]> => {
  const { data } = await apiClient.get<ApiDoctor[]>('/doctors', { params });
  return data;
};

export const fetchDoctor = async (slug: string): Promise<ApiDoctor> => {
  const { data } = await apiClient.get<ApiDoctor>(`/doctors/${slug}`);
  return data;
};
