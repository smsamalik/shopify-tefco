import { customAlphabet } from "nanoid";

// Unambiguous alphabet (no 0/O, 1/I) for references humans will read aloud
// over the phone.
const nanoid = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);

/** e.g. PCL-BK-7F3K2Q */
export function generateBookingReference() {
  return `PCL-BK-${nanoid()}`;
}

/** e.g. PCL-QT-7F3K2Q */
export function generateQuoteReference() {
  return `PCL-QT-${nanoid()}`;
}

/** e.g. PCL-OP-7F3K2Q */
export function generateOperatorReference() {
  return `PCL-OP-${nanoid()}`;
}
