import { SchemaSection, SchemaField } from './schema-types';
import { ConfigSection } from './types';

/**
 * Get all fields marked as unique from a schema section
 */
export function getUniqueFields(schema: SchemaSection): SchemaField[] {
    return schema.fields.filter(field => field.unique === true);
}

/**
 * Validate unique fields against existing sections
 * Returns array of validation errors
 */
export function validateUniqueFields(
    schema: SchemaSection,
    formData: Record<string, any>,
    existingSections: ConfigSection[],
    editingSectionId?: string
): { field: string; error: string }[] {
    const errors: { field: string; error: string }[] = [];
    const uniqueFields = getUniqueFields(schema);

    for (const field of uniqueFields) {
        const value = formData[field.name];

        // Skip validation if field is empty and not required
        if (!value && !field.required) continue;

        const scope = field.uniqueScope || 'section-type';

        // Check for conflicts
        const conflict = existingSections.find(section => {
            // Skip the section being edited
            if (editingSectionId && section.id === editingSectionId) return false;

            // Check scope
            if (scope === 'section-type' && section.type !== schema.type) return false;

            // Check if value matches
            return section.options[field.name] === value;
        });

        if (conflict) {
            errors.push({
                field: field.name,
                error: `This ${field.label.toLowerCase()} is already used in section [${conflict.name}]`
            });
        }
    }

    return errors;
}

/**
 * Generate smart suggestions for unique field values when duplicating
 */
export function suggestUniqueValues(
    sourceSection: ConfigSection,
    uniqueFields: SchemaField[]
): Record<string, any> {
    const suggestions: Record<string, any> = {};

    for (const field of uniqueFields) {
        const sourceValue = sourceSection.options[field.name];

        if (typeof sourceValue === 'string') {
            // Try to increment numbers in the string
            const match = sourceValue.match(/^(.*?)(\d+)$/);
            if (match) {
                const prefix = match[1];
                const number = parseInt(match[2], 10);
                suggestions[field.name] = `${prefix}${number + 1}`;
            } else {
                // Append -copy or increment copy number
                const copyMatch = sourceValue.match(/^(.*?)-copy(\d*)$/);
                if (copyMatch) {
                    const base = copyMatch[1];
                    const copyNum = copyMatch[2] ? parseInt(copyMatch[2], 10) : 1;
                    suggestions[field.name] = `${base}-copy${copyNum + 1}`;
                } else {
                    suggestions[field.name] = `${sourceValue}-copy`;
                }
            }
        } else if (typeof sourceValue === 'number') {
            suggestions[field.name] = sourceValue + 1;
        } else {
            suggestions[field.name] = sourceValue;
        }
    }

    return suggestions;
}

/**
 * Validate section name uniqueness
 */
export function validateSectionName(
    sectionName: string,
    existingSections: ConfigSection[],
    editingSectionId?: string
): string | null {
    const conflict = existingSections.find(section => {
        if (editingSectionId && section.id === editingSectionId) return false;
        return section.name === sectionName;
    });

    if (conflict) {
        return `Section name [${sectionName}] is already in use`;
    }

    return null;
}
