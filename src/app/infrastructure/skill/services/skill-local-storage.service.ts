import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SkillRepository } from '../../../domain/skill/repositories/skill.repository';
import { Skill, SkillCategory, SkillLevel } from '../../../domain/skill/models/skill';

const STORAGE_KEY = 'developer_skills';
const INITIAL_SKILLS: Skill[] = [
  {
    id: '1',
    name: 'Angular',
    category: SkillCategory.Frontend,
    level: SkillLevel.Advanced,
    yearsOfExperience: 5,
    description: 'Framework frontend para aplicaciones web',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'TypeScript',
    category: SkillCategory.Frontend,
    level: SkillLevel.Expert,
    yearsOfExperience: 6,
    description: 'Superset de JavaScript con tipado estático',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Node.js',
    category: SkillCategory.Backend,
    level: SkillLevel.Advanced,
    yearsOfExperience: 4,
    description: 'Entorno de ejecución de JavaScript en el servidor',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'PostgreSQL',
    category: SkillCategory.Database,
    level: SkillLevel.Intermediate,
    yearsOfExperience: 3,
    description: 'Sistema de gestión de bases de datos relacional',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

@Injectable({ providedIn: 'root' })
export class SkillLocalStorageService implements SkillRepository {
  constructor() {
    this.initializeStorage();
  }

  private initializeStorage(): void {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SKILLS));
    }
  }

  private getSkillsFromStorage(): Skill[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveSkillsToStorage(skills: Skill[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  async get(): Promise<Skill[]> {
    return this.getSkillsFromStorage();
  }

  async getById(id: string): Promise<Skill> {
    const skills = this.getSkillsFromStorage();
    const skill = skills.find((s) => s.id === id);
    if (!skill) {
      throw new Error(`Skill con ID ${id} no encontrada`);
    }
    return skill;
  }

  create(skill: Skill): Observable<Skill> {
    const skills = this.getSkillsFromStorage();
    const newSkill: Skill = {
      ...skill,
      id: this.generateId(),
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    skills.push(newSkill);
    this.saveSkillsToStorage(skills);
    return of(newSkill).pipe(delay(300));
  }

  update(skill: Skill): Observable<Skill> {
    const skills = this.getSkillsFromStorage();
    const index = skills.findIndex((s) => s.id === skill.id);
    if (index === -1) {
      throw new Error(`Skill con ID ${skill.id} no encontrada`);
    }
    const updatedSkill: Skill = {
      ...skill,
      updatedAt: new Date().toISOString(),
    };
    skills[index] = updatedSkill;
    this.saveSkillsToStorage(skills);
    return of(updatedSkill).pipe(delay(300));
  }

  delete(id: string): Observable<{ message: string }> {
    const skills = this.getSkillsFromStorage();
    const filteredSkills = skills.filter((s) => s.id !== id);
    if (skills.length === filteredSkills.length) {
      throw new Error(`Skill con ID ${id} no encontrada`);
    }
    this.saveSkillsToStorage(filteredSkills);
    return of({ message: 'Skill eliminada correctamente' }).pipe(delay(300));
  }
}
