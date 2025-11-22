import { Validators } from '@angular/forms';
import { FormConfig } from 'cc-form-engine';
import { Skill, SkillCategory, SkillLevel } from '../../../domain/skill/models/skill';

export const SKILL_FORM_CONFIG: FormConfig<Skill> = {
  id: {
    type: 'string',
    defaultValue: '',
  },
  name: {
    type: 'string',
    defaultValue: '',
    validators: [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
    ],
  },
  category: {
    type: 'string',
    defaultValue: SkillCategory.Frontend,
    validators: [Validators.required],
  },
  level: {
    type: 'string',
    defaultValue: SkillLevel.Beginner,
    validators: [Validators.required],
  },
  yearsOfExperience: {
    type: 'number',
    defaultValue: 0,
    validators: [Validators.required, Validators.min(0), Validators.max(50)],
  },
  description: {
    type: 'string',
    defaultValue: '',
    validators: [Validators.maxLength(500)],
  },
  isActive: {
    type: 'boolean',
    defaultValue: true,
  },
  createdAt: {
    type: 'date',
    defaultValue: new Date(),
  },
  updatedAt: {
    type: 'date',
    defaultValue: new Date(),
  },
};
