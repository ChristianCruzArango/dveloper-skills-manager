export interface Skill {
  id?: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description?: string;
  isActive?: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export enum SkillCategory {
  Frontend = 'frontend',
  Backend = 'backend',
  Mobile = 'mobile',
  DevOps = 'devops',
  Database = 'database',
  Testing = 'testing',
  Other = 'other',
}

export enum SkillLevel {
  Beginner = 'beginner',
  Intermediate = 'intermediate',
  Advanced = 'advanced',
  Expert = 'expert',
}
