/**
 * BWG's office address and phone numbers — the one place they are written.
 *
 * The homepage contact section and the privacy policy both read from here, so a
 * move or a new number is one edit rather than two that can drift apart.
 *
 * Numbers are printed in Egyptian local form, as BWG supplied them. The
 * landline carries the Cairo area code (02), without which it does not connect
 * from a mobile or from outside Cairo. WhatsApp needs the international form,
 * so its link drops the leading 0 and prefixes the country code, 20 — the same
 * number, written for wa.me.
 */

/** The Google Maps pin for the office. Opened in a new tab. */
export const OFFICE_MAP_URL =
  "https://www.google.com/maps/place/30%C2%B005'32.1%22N+31%C2%B022'36.1%22E/@30.0922585,31.3741112,17z/data=!3m1!4b1!4m4!3m3!8m2!3d30.0922585!4d31.3766861";

export const OFFICE_ADDRESS: readonly string[] = [
  '39B El Multaqa El Arabi Street',
  'Sheraton Residences',
  'Ground Floor – Private Entrance',
];

export const LANDLINE = { value: '02 2065 0073', href: 'tel:0220650073' } as const;

export const MOBILE = { value: '01231032771', href: 'tel:01231032771' } as const;

export const WHATSAPP_URL = 'https://wa.me/201231032771';
