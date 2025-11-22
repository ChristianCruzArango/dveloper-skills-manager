import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';
import { Skill } from '../../../domain/skill/models/skill';
import { environment } from '../../../../environments/environment';

const BASE_URL = `${environment.baseUrl}/skills`;

@Injectable({ providedIn: 'root' })
export class SkillApi implements SkillRepository {
  private readonly http = inject(HttpClient);

  async get(): Promise<Skill[]> {
    return this.http.get<Skill[]>(BASE_URL).toPromise() as Promise<Skill[]>;
  }

  async getById(id: string): Promise<Skill> {
    return this.http.get<Skill>(`${BASE_URL}/${id}`).toPromise() as Promise<Skill>;
  }

  create(skill: Skill): Observable<Skill> {
    return this.http.post<Skill>(BASE_URL, skill);
  }

  update(skill: Skill): Observable<Skill> {
    return this.http.patch<Skill>(`${BASE_URL}/${skill.id}`, skill);
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${BASE_URL}/${id}`);
  }
}
