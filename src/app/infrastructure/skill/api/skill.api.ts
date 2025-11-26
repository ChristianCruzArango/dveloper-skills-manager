import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';
import { Skill } from '../../../domain/skill/models/skill';
import { environment } from '../../../../environments/environment';
import { EncryptionService } from '../../../core/services/encryption.service';

const BASE_URL = `${environment.baseUrl}/skills`;
const STORAGE_KEY = 'encrypted_developer_skills';

@Injectable({ providedIn: 'root' })
export class SkillApi implements SkillRepository {
  private readonly http = inject(HttpClient);
  private readonly encryption = inject(EncryptionService);
  private hasLoadedFromApi = false;

  private getSkillsFromLocalStorage(): Skill[] {
    const encryptedData = localStorage.getItem(STORAGE_KEY);
    if (!encryptedData) return [];

    const decrypted = this.encryption.decryptObject<Skill[]>(encryptedData);
    return decrypted || [];
  }

  private saveSkillsToLocalStorage(skills: Skill[]): void {
    const encrypted = this.encryption.encryptObject(skills);
    localStorage.setItem(STORAGE_KEY, encrypted);
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  async get(): Promise<Skill[]> {
    if (!this.hasLoadedFromApi) {
      try {
        const skillsFromApi = await this.http.get<Skill[]>(BASE_URL).toPromise() as Skill[];
        this.saveSkillsToLocalStorage(skillsFromApi);
        this.hasLoadedFromApi = true;
        return skillsFromApi;
      } catch (error) {
        return this.getSkillsFromLocalStorage();
      }
    } else {
      return this.getSkillsFromLocalStorage();
    }
  }

  async getById(id: string): Promise<Skill> {
    const skills = this.getSkillsFromLocalStorage();
    const skill = skills.find((s) => s.id === id);
    if (!skill) {
      throw new Error(`Skill con ID ${id} no encontrada`);
    }
    return skill;
  }

  create(skill: Skill): Observable<Skill> {
    const skills = this.getSkillsFromLocalStorage();
    const newSkill: Skill = {
      ...skill,
      id: this.generateId(),
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    skills.unshift(newSkill);
    this.saveSkillsToLocalStorage(skills);
    return of(newSkill);
  }

  update(skill: Skill): Observable<Skill> {
    const skills = this.getSkillsFromLocalStorage();
    const index = skills.findIndex((s) => s.id === skill.id);
    if (index === -1) {
      throw new Error(`Skill con ID ${skill.id} no encontrada`);
    }
    const updatedSkill: Skill = {
      ...skill,
      updatedAt: new Date().toISOString(),
    };
    skills[index] = updatedSkill;
    this.saveSkillsToLocalStorage(skills);
    return of(updatedSkill);
  }

  delete(id: string): Observable<{ message: string }> {
    const skills = this.getSkillsFromLocalStorage();
    const filteredSkills = skills.filter((s) => s.id !== id);
    if (skills.length === filteredSkills.length) {
      throw new Error(`Skill con ID ${id} no encontrada`);
    }
    this.saveSkillsToLocalStorage(filteredSkills);
    return of({ message: 'Skill eliminada correctamente' });
  }
}
