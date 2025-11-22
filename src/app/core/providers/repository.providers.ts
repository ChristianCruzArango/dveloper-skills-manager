import { Provider } from '@angular/core';
import { SKILL_REPOSITORY } from '../../domain/skill/repositories/skill.token';
import { SkillApi } from '../../infrastructure/skill/api/skill.api';

export const repositoryProviders: Provider[] = [
  {
    provide: SKILL_REPOSITORY,
    useClass: SkillApi,
  },
];
