import { Injectable, inject, signal, computed } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import {
  CreateSkillUseCase,
  UpdateSkillUseCase,
  DeleteSkillUseCase,
  GetSkillsUseCase,
} from './use-cases';
import { Skill } from '../../domain/skill/models/skill';

@Injectable({ providedIn: 'root' })
export class SkillFacade {
  private readonly createUseCase = inject(CreateSkillUseCase);
  private readonly updateUseCase = inject(UpdateSkillUseCase);
  private readonly deleteUseCase = inject(DeleteSkillUseCase);
  private readonly getUseCase = inject(GetSkillsUseCase);

  private readonly _skills = signal<Skill[]>([]);
  private readonly _isLoading = signal(false);

  readonly skills = this._skills.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  async loadSkills(): Promise<void> {
    this._isLoading.set(true);
    try {
      const skills = await this.getUseCase.execute();
      this._skills.set(skills);
    } finally {
      this._isLoading.set(false);
    }
  }

  create(skill: Skill): Observable<Skill> {
    return this.createUseCase.execute(skill).pipe(
      tap(() => this.loadSkills())
    );
  }

  update(skill: Skill): Observable<Skill> {
    return this.updateUseCase.execute(skill).pipe(
      tap(() => this.loadSkills())
    );
  }

  delete(id: string): Observable<{ message: string }> {
    return this.deleteUseCase.execute(id).pipe(
      tap(() => this.loadSkills())
    );
  }
}
