export function usesMriQueue(service: { name?: string; nameUz?: string; badgeTag?: string; badgeTagUz?: string }): boolean {
  return [service.name, service.nameUz, service.badgeTag, service.badgeTagUz].some(value =>
    /(?:^|[^a-zа-яё])(?:мрт|mrt|mri)(?:$|[^a-zа-яё])/i.test(value || '')
  );
}
