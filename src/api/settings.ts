import apiClient from './client';
import type { ApiSiteSetting } from '../types/api';

export const fetchSettings = async (): Promise<ApiSiteSetting[]> => {
  const { data } = await apiClient.get<ApiSiteSetting[]>('/site-settings');
  return data;
};
