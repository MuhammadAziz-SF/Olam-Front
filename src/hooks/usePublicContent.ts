import { useSettings } from '../context/settings-context';
import { locations } from '../data/locations';
import type { Location } from '../types';
import { phoneHref } from '../data/locations';

export function usePublicContent<T>(key: string, fallback: T): T {
  return useSettings().getSetting(key, fallback);
}

type BranchContent = { id: string; nameRu: string; nameUz: string; address: string; phone1: string; phone2?: string; imageUrl?: string };

export function usePublicBranches(): Location[] {
  const stored = usePublicContent<BranchContent[] | null>('content_branches', null);
  return stored ? stored.map((branch) => ({ id: branch.id, nameRu: branch.nameRu, nameUz: branch.nameUz, address: branch.address, phones: [branch.phone1, branch.phone2].filter((phone): phone is string => Boolean(phone)), imageUrl: branch.imageUrl })) : locations;
}

export function mediaUrl(value?: string | null): string | undefined {
  if (!value) return undefined;
  if (value.startsWith('/uploads/')) return new URL(import.meta.env.VITE_API_BASE_URL || '/api', window.location.origin).origin + value;
  return value;
}

export function useClinicPhone(): { phone: string; href: string } {
  const content = usePublicContent<Record<string, string>>('content_contacts', {});
  const phone = content.phone || '+998 71 272 50 02';
  return { phone, href: phoneHref(phone) };
}
