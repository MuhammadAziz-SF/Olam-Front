import { isAxiosError } from 'axios';

// Network failures and 5xx responses do not mean that a public page was removed.
export function isMissingPage(error: unknown): boolean {
  return isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 410);
}
