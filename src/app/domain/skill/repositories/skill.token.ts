import { InjectionToken } from '@angular/core';
import { SkillRepository } from './skill.repository';

export const SKILL_REPOSITORY = new InjectionToken<SkillRepository>('SkillRepository');
