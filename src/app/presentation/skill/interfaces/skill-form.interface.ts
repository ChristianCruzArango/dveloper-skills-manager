import { SkillCategory, SkillLevel } from '../../../domain/skill/models/skill';

export interface SkillForm {
  id?: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description?: string;
}
