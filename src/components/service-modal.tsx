import type { Service } from '../types';

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
  if (!isOpen || !service) return null;
  return <p onClick={onClose}>ServiceModal</p>;
}
