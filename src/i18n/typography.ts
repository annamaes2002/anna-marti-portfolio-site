// French puts a space before : ; ? ! and inside « », and that space must not break,
// or the punctuation can wrap onto a line of its own. Writing the text with ordinary
// spaces and converting them here keeps the language file easy to read and edit.
const NBSP = ' ';

const fixString = (text: string) =>
  text.replace(/ ([:;?!»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);

export const frenchSpacing = <T>(value: T): T => {
  if (typeof value === 'string') return fixString(value) as T;
  if (Array.isArray(value)) return value.map(frenchSpacing) as T;
  if (typeof value === 'function') {
    const fn = value as (...args: unknown[]) => unknown;
    return ((...args: unknown[]) => frenchSpacing(fn(...args))) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, frenchSpacing(v)])) as T;
  }
  return value;
};
