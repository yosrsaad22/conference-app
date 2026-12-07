export interface Conference {
  id: number; title: string; description: string; date: string; location: string; places: number;
}
export const CONFERENCES: Conference[] = [
  { id: 2, title: 'Angular 21 Conference', description: 'Découvrir les nouveautés d’Angular 21.', date: '15/12/2026', location: 'Tunis', places: 25 },
  { id: 3, title: 'Signals Workshop', description: 'Atelier pratique sur les Signals Angular.', date: '30/12/2026', location: 'Ariana', places: 20 },
  { id: 4, title: 'Web Workshop', description: 'Atelier de développement web.', date: '20/12/2026', location: 'Sousse', places: 2 }
];
export const OLD_CONFERENCE: Conference = { id: 1, title: 'Ancienne Conference', description: 'Cette conférence est ancienne et ne doit pas être affichée parmi les conférences à venir.', date: '15/08/2026', location: 'Tunis', places: 4 };
