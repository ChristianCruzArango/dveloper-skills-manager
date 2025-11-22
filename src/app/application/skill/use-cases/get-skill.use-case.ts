import { inject, Injectable } from '@angular/core';
import { SKILL_REPOSITORY } from '../../../domain/skill/repositories/skill.token';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';
import { Skill } from '../../../domain/skill/models/skill';

@Injectable({ providedIn: 'root' })
export class GetSkillsUseCase {
  private readonly repository = inject<SkillRepository>(SKILL_REPOSITORY);

  execute(): Promise<Skill[]> {
    return this.repository.get();
  }
}
