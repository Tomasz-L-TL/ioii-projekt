export const screens = [
  { id: 'UI-01', title: 'Logowanie', short: 'Ekran logowania' },
  { id: 'UI-02', title: 'Kalendarz studenta', short: 'Kalendarz' },
  { id: 'UI-03', title: 'Moje rezerwacje', short: 'Moje rezerwacje' },
  { id: 'UI-04', title: 'Zarządzanie salami', short: 'Sale' },
  { id: 'UI-05', title: 'Wszystkie rezerwacje', short: 'Rezerwacje studentów' },
  { id: 'UI-06', title: 'Blokady sal', short: 'Blokady sal' },
  {
    id: 'UI-07',
    title: 'Rezerwacja w imieniu studenta',
    short: 'Rezerwacja dla studenta',
  },
] as const;
export type ScreenId = (typeof screens)[number]['id'];
