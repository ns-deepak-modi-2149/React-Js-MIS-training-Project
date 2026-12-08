/** Todo categories — each has a label and an illustration in /public/images. */
export const CATEGORIES = Object.freeze([
  { value: 'work', label: 'Work' },
  { value: 'learning', label: 'Learning' },
  { value: 'personal', label: 'Personal' },
  { value: 'health', label: 'Health' },
  { value: 'shopping', label: 'Shopping' },
]);

export const DEFAULT_CATEGORY = 'personal';

export const categoryLabel = (value) =>
  CATEGORIES.find((c) => c.value === value)?.label ?? 'Other';

export const categoryImage = (value) =>
  `/images/${CATEGORIES.some((c) => c.value === value) ? value : DEFAULT_CATEGORY}.svg`;
