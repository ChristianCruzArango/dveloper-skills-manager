import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillFacade } from '../../../../application/skill/skill.facade';
import { Skill } from '../../../../domain/skill/models/skill';
import { SkillFormComponent } from '../skill-form/skill-form.component';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [CommonModule, SkillFormComponent],
  templateUrl: './skill-list.component.html',
  styleUrls: ['./skill-list.component.css'],
})
export class SkillListComponent implements OnInit {
  private readonly facade = inject(SkillFacade);

  readonly skills = this.facade.skills;
  readonly isLoading = this.facade.isLoading;
  readonly selectedSkill = signal<Skill | null>(null);
  readonly showForm = signal(false);
  readonly searchQuery = signal('');

  ngOnInit(): void {
    this.facade.loadSkills();
  }

  get filteredSkills(): Skill[] {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.skills();

    return this.skills().filter(
      (skill) =>
        skill.name.toLowerCase().includes(query) ||
        skill.category.toLowerCase().includes(query) ||
        skill.level.toLowerCase().includes(query) ||
        skill.description?.toLowerCase().includes(query)
    );
  }

  openCreateForm(): void {
    this.selectedSkill.set(null);
    this.showForm.set(true);
  }

  openEditForm(skill: Skill): void {
    this.selectedSkill.set(skill);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.selectedSkill.set(null);
  }

  deleteSkill(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta skill?')) {
      this.facade.delete(id).subscribe({
        next: () => {
          alert('Skill eliminada correctamente');
        },
        error: (err) => {
          alert('Error al eliminar la skill: ' + err.message);
        },
      });
    }
  }

  getCategoryBadgeClass(category: string): string {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold';
    const categoryClasses: Record<string, string> = {
      frontend: 'bg-blue-100 text-blue-800',
      backend: 'bg-green-100 text-green-800',
      mobile: 'bg-purple-100 text-purple-800',
      devops: 'bg-orange-100 text-orange-800',
      database: 'bg-red-100 text-red-800',
      testing: 'bg-yellow-100 text-yellow-800',
      other: 'bg-gray-100 text-gray-800',
    };
    return `${baseClasses} ${categoryClasses[category] || categoryClasses['other']}`;
  }

  getLevelBadgeClass(level: string): string {
    const baseClasses = 'px-3 py-1 rounded-full text-xs font-semibold';
    const levelClasses: Record<string, string> = {
      beginner: 'bg-gray-100 text-gray-800',
      intermediate: 'bg-blue-100 text-blue-800',
      advanced: 'bg-indigo-100 text-indigo-800',
      expert: 'bg-purple-100 text-purple-800',
    };
    return `${baseClasses} ${levelClasses[level] || levelClasses['beginner']}`;
  }
}
