import { customAlphabet } from "nanoid";

const YEAR = "2027";

/** Generates ICONFIRM-2027-XXXXXX — 6 uppercase alphanumeric chars */
const alphanumUpper = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 6);

export function generateConferenceId(): string {
  return `ICONFIRM-${YEAR}-${alphanumUpper()}`;
}

/** Formats a sequential counter as PAPER-2027-00001 */
export function formatPaperId(seq: number): string {
  return `PAPER-${YEAR}-${String(seq).padStart(5, "0")}`;
}
