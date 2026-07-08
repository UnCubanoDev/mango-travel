export function cn(...classes: (string | boolean | undefined | null | number)[]): string {
  return classes.filter(Boolean).join(' ')
}
