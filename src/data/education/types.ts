export type BoardSlug = 'cbse' | 'icse' | 'ib' | 'igcse' | 'isc' | 'tn-state-board' | 'tn-matriculation';

export interface BoardInfo {
  id: string;
  slug: BoardSlug;
  name: string;
  fullName: string;
  authority: string;
  officialWebsite: string;
  description: string;
  color: {
    primary: string;
    gradient: string;
    accent: string;
    light: string;
    border: string;
  };
  classes: number[];
}
