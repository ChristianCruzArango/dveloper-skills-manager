import { Component, inject, input, output, OnInit, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormGeneratorService } from 'cc-form-engine';
import { SkillFacade } from '../../../../application/skill/skill.facade';
import { Skill, SkillCategory, SkillLevel } from '../../../../domain/skill/models/skill';
import { SKILL_FORM_CONFIG } from '../../config/skill-form.config';

@Component({
  selector: 'app-skill-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './skill-form.component.html',
  styleUrls: ['./skill-form.component.css'],
})
export class SkillFormComponent implements OnInit {
  private readonly facade = inject(SkillFacade);
  private readonly formGenerator = inject(FormGeneratorService);

  readonly skill = input<Skill | null>(null);
  readonly close = output<void>();

  skillForm!: FormGroup;
  hasChanges!: WritableSignal<boolean>;
  readonly isSubmitting = signal(false);

  readonly categoryOptions = [
    { value: SkillCategory.Frontend, label: 'Frontend' },
    { value: SkillCategory.Backend, label: 'Backend' },
    { value: SkillCategory.Mobile, label: 'Mobile' },
    { value: SkillCategory.DevOps, label: 'DevOps' },
    { value: SkillCategory.Database, label: 'Database' },
    { value: SkillCategory.Testing, label: 'Testing' },
    { value: SkillCategory.Other, label: 'Otro' },
  ];

  readonly levelOptions = [
    { value: SkillLevel.Beginner, label: 'Principiante' },
    { value: SkillLevel.Intermediate, label: 'Intermedio' },
    { value: SkillLevel.Advanced, label: 'Avanzado' },
    { value: SkillLevel.Expert, label: 'Experto' },
  ];

  get isEditMode(): boolean {
    return !!this.skill()?.id;
  }

  ngOnInit(): void {
    const existingSkill = this.skill();

    if (existingSkill) {
      this.skillForm = this.formGenerator.generateFormGroupFromData(
        SKILL_FORM_CONFIG,
        existingSkill
      );
    } else {
      this.skillForm = this.formGenerator.generateFormGroup(SKILL_FORM_CONFIG);
    }

    this.hasChanges = this.formGenerator.getHasChanges(this.skillForm);
  }

  submit(): void {
    if (this.skillForm.invalid) {
      this.skillForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const skillData: Skill = this.formGenerator.getTypedFormValues(
      this.skillForm,
      SKILL_FORM_CONFIG
    );

    const operation$ = this.isEditMode
      ? this.facade.update(skillData)
      : this.facade.create(skillData);

    operation$.subscribe({
      next: () => {
        this.isSubmitting.set(false);
        alert(
          this.isEditMode
            ? 'Skill actualizada correctamente'
            : 'Skill creada correctamente'
        );
        this.formGenerator.resetFormState(this.skillForm);
        this.close.emit();
      },
      error: (err) => {
        this.isSubmitting.set(false);
        alert('Error: ' + err.message);
      },
    });
  }

  cancel(): void {
    if (this.hasChanges() && !this.isEditMode && this.skillForm.dirty) {
      if (!confirm('¿Estás seguro de cancelar? Los cambios se perderán.')) {
        return;
      }
    }
    this.close.emit();
  }
}
