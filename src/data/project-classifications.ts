/** Shared cup classification; numeric URL values are independent of the former sewing levels. */
export const PROJECT_CUP_TYPES = [
  { value: "1", label: "Geeignet für Einsteigerinnen" },
  { value: "2", label: "2-geteilter Cup" },
  { value: "3", label: "3-geteilter Cup" },
] as const;

export type CupType = 1 | 2 | 3;

export function cupTypeLabel(value: CupType) {
  return PROJECT_CUP_TYPES.find((option) => Number(option.value) === value)?.label ?? "";
}