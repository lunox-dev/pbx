export type FieldType = 'string' | 'number' | 'boolean' | 'select' | 'list' | 'map';

export interface SchemaField {
    name: string;
    label: string;
    type: FieldType;
    required?: boolean;
    defaultValue?: any;
    placeholder?: string;
    description?: string;
    info?: string;
    example?: string;
    validation?: {
        min?: number;
        max?: number;
        pattern?: string;
        regex?: string; // Alias for pattern
        message?: string;
    };
    options?: string[] | { label: string; value: string }[];
    component?: 'sound-picker' | 'ivr-options' | 'destination-picker' | 'time-group-picker' | 'endpoint-picker';

    // Field grouping
    group?: string;

    // Conditional rendering
    dependsOn?: {
        field: string;
        operator: 'equals' | 'notEquals' | 'contains' | 'greaterThan' | 'lessThan';
        value: any;
    };

    // Multi-value support
    multiValue?: boolean;

    // Rich documentation
    helpMarkdown?: string;

    // Metadata
    deprecated?: boolean;
    advanced?: boolean;
    icon?: string;

    // Uniqueness validation
    unique?: boolean;
    uniqueScope?: 'global' | 'section-type';
}

export interface SchemaFieldGroup {
    name: string;
    label: string;
    description?: string;
    collapsed?: boolean; // Default collapsed state
    icon?: string; // Optional icon name
}

export interface SchemaSection {
    type: string; // e.g., 'endpoint'
    label: string; // e.g., 'Endpoint'
    description?: string;
    fields: SchemaField[];
    groups?: SchemaFieldGroup[]; // Optional field groups for organization
    icon?: string; // Optional icon for the section type
}

export interface ConfigModuleSchema {
    filename: string; // e.g., 'pjsip'
    title: string;
    description?: string; // Module-level description
    sections: SchemaSection[];
    icon?: string; // Optional icon for the module
}
