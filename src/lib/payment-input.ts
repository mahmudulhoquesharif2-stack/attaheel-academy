// Shared by the payment form and the API, so both accept the same input

// Bangla digits to English, without spaces or dashes
function clean(value: unknown): string {
  return String(value ?? '')
    .replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))
    .replace(/[\s-]/g, '')
}

export function normalizeTrxId(value: unknown): string {
  return clean(value).toUpperCase()
}

// Returns 01XXXXXXXXX, or null when it is not a Bangladeshi mobile number
export function normalizeSenderNumber(value: unknown): string | null {
  const number = clean(value).replace(/^\+?88/, '')
  return /^01[3-9]\d{8}$/.test(number) ? number : null
}
