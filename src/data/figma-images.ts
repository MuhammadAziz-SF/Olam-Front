// Only pair a portrait with the person named in the Figma design.
const doctorPortraits: Record<string, string> = {
  'Дильдора Азимова': '/figma/doctor-dildora-azimova.jpg',
  'Алишер Мухитдинов': '/figma/doctor-alisher-muhitdinov.jpg',
  'Муниса Икромова': '/figma/doctor-munisa-ikromova.jpg',
};

export function figmaDoctorPortrait(name: string): string | undefined {
  return doctorPortraits[name.trim().replace(/\s+/g, ' ')];
}
