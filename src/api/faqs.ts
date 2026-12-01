import apiClient from './client';
import type { ApiFaq } from '../types/api';

export const fetchFaqs = async (params: {
  context: 'home' | 'service' | 'doctor' | 'contacts';
  contextId?: string;
}): Promise<ApiFaq[]> => {
  const { data } = await apiClient.get<ApiFaq[]>('/faqs', { params });
  return data;
};
