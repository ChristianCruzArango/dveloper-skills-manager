import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SKILL_REPOSITORY } from '../../../domain/skill/repositories/skill.token';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';
import { Skill } from '../../../domain/skill/models/skill';

@Injectable({ providedIn: 'root' })
export class CreateSkillUseCase {
  private readonly repository = inject<SkillRepository>(SKILL_REPOSITORY);

  execute(skill: Skill): Observable<Skill> {
    return this.repository.create(skill);
  }
}
