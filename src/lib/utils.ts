// A simple utility to merge class names.
// It filters out falsy values (null, undefined, false) and joins the rest.

export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ');
}