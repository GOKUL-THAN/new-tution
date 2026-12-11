export type BoardSlug =
  | 'cbse'
  | 'icse'
  | 'tn-state-board'
  | 'tn-matriculation'
  | 'ib'
  | 'igcse';

export type CurriculumLevel = 'middle' | 'secondary' | 'senior';

export interface CurriculumStream {
  name: string;
  subjects: string[];
}

export interface CurriculumStage {
  label: string;
  description: string;
  subjects: string[];
  streams?: CurriculumStream[];
}

export interface BoardInfo {
  slug: BoardSlug;
  name: string;
  menuName: string;
  fullName: string;
  curriculum: string;
  description: string;
  classNote: string;
  officialWebsite: string;
  classes: number[];
  classDescriptions?: Partial<Record<number, string>>;
  stages: Record<CurriculumLevel, CurriculumStage>;
}

export interface ClassInfo {
  number: number;
  stage: string;
  description: string;
  subjects: string[];
}
