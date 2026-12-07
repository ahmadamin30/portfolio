export type SkillCategory =
  | 'Frontend & UI'
  | 'Backend & Data'
  | 'Engineering & Tools'
  | string;

export interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
  iconKey?: string | null;
  noteAr?: string | null;
  noteEn?: string | null;
  noteTr?: string | null;
  focusAr?: string | null;
  focusEn?: string | null;
  focusTr?: string | null;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}
