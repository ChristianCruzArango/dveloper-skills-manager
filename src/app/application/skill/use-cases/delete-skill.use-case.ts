import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SKILL_REPOSITORY } from '../../../domain/skill/repositories/skill.token';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';

@Injectable({ providedIn: 'root' })
export class DeleteSkillUseCase {
  private readonly repository = inject<SkillRepository>(SKILL_REPOSITORY);

  execute(id: string): Observable<{ message: string }> {
    return this.repository.delete(id);
  }
}
