// Shared contact details used by the top bar, navbar, contact section and footer.

// [VERIFY WITH HOSPITAL] [VERIFY NUMBER]
// Emergency line is a placeholder. Confirm with hospital administration before launch,
// then update EMERGENCY_TEL (dialable, no spaces) and EMERGENCY_DISPLAY (shown on screen).
export const EMERGENCY_TEL = '+251112370000'
export const EMERGENCY_DISPLAY = '+251 11 237 0000'

// Google Plus Code for the hospital. // [VERIFY WITH HOSPITAL]
export const PLUS_CODE = '3G9C+2QQ'

const MAP_QUERY = `Holeta Hospital, ${PLUS_CODE}, Holeta, Ethiopia`

// Keyless embed URL (loaded lazily inside an iframe).
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`

export const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Holeta+Hospital+3G9C+2QQ+Holeta+Ethiopia'
