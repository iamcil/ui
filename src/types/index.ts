export type ThemeMode = 'light' | 'dark';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
}
