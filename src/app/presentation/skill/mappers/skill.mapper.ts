import { Skill } from '../../../domain/skill/models/skill';
import { SkillForm } from '../interfaces/skill-form.interface';

export class SkillMapper {
  /**
   * Convierte los datos del formulario al modelo del dominio
   */
  static formToDomain(formData: SkillForm): Skill {
    return {
      id: formData.id,
      name: formData.name,
      category: formData.category,
      level: formData.level,
      yearsOfExperience: Number(formData.yearsOfExperience),
      description: formData.description || undefined,
    };
  }

  /**
   * Convierte el modelo del dominio a datos del formulario
   */
  static domainToForm(skill: Skill): SkillForm {
    return {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      level: skill.level,
      yearsOfExperience: skill.yearsOfExperience,
      description: skill.description || '',
    };
  }
}
