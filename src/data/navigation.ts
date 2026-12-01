import type { NavItem } from '../types';

export const navigationItems: NavItem[] = [
  { labelRu: 'О клинике', labelUz: 'Klinika haqida', href: '/about' },
  { labelRu: 'Услуги', labelUz: 'Xizmatlar', href: '/services', hasDropdown: true },
  { labelRu: 'Врачи', labelUz: 'Shifokorlar', href: '/doctors' },
  { labelRu: 'Контакты', labelUz: 'Aloqa', href: '/contacts' },
];
