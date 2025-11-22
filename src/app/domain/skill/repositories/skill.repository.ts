import { Observable } from 'rxjs';
import { Skill } from '../models/skill';

export abstract class SkillRepository {
  abstract get(): Promise<Skill[]>;
  abstract getById(id: string): Promise<Skill>;
  abstract create(skill: Skill): Observable<Skill>;
  abstract update(skill: Skill): Observable<Skill>;
  abstract delete(id: string): Observable<{ message: string }>;
}
