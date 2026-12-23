// The part of the app with no screen in it. The web app and the phone app
// import this same file.
export type Report = { id: number; street: string; fixed: boolean };

export const add = (reports: Report[], street: string): Report[] =>
  street.trim() === '' ? reports : [{ id: Math.max(0, ...reports.map((r) => r.id)) + 1, street: street.trim(), fixed: false }, ...reports];

export const toggle = (reports: Report[], id: number): Report[] =>
  reports.map((r) => (r.id === id ? { ...r, fixed: !r.fixed } : r));

export const visible = (reports: Report[], onlyOpen: boolean): Report[] =>
  onlyOpen ? reports.filter((r) => !r.fixed) : reports;
