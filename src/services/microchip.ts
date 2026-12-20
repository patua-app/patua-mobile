const MICROCHIP_ISO_PATTERN = /^\d{15}$/;

export function normalizeMicrochipCode(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function isValidIsoMicrochip(raw: string): boolean {
  return MICROCHIP_ISO_PATTERN.test(normalizeMicrochipCode(raw));
}
