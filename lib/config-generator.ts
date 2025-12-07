
import { ProjectState, ConfigFile } from "./types";
import { generatePjsipConf } from "./pjsip-generator";
import { generateExtensionsConf } from "./dialplan-generator";

export const generateGenericConf = (config: ConfigFile): string => {
    let content = '';
    config.sections.forEach((section) => {
        content += `[${section.name}]\n`;
        // Only add type if it's not empty and usually typically needed, but for generic confs 
        // Asterisk often just uses section headers. However, our schema usually has 'type'.
        // If type is same as section name (rare) or generic, we include it.
        // Actually, looking at file-utils, it always adds type per section.
        if (section.type) {
            content += `type=${section.type}\n`;
        }

        Object.entries(section.options).forEach(([key, value]) => {
            if (value === undefined || value === null || value === "") return;

            if (Array.isArray(value)) {
                value.forEach(v => {
                    if (v !== undefined && v !== null && v !== "") {
                        content += `${key}=${v}\n`;
                    }
                });
            } else {
                content += `${key}=${value}\n`;
            }
        });
        content += '\n';
    });
    return content;
};

export const generateConfigContent = (filename: string, state: ProjectState): string => {
    if (filename === 'pjsip.conf') {
        return generatePjsipConf(state);
    }

    if (filename === 'extensions.conf') {
        return generateExtensionsConf(state);
    }

    // For other files, look in configs
    const config = state.configs[filename.replace('.conf', '')];
    if (config) {
        return generateGenericConf(config);
    }

    return `; Config file ${filename} not found or empty\n`;
};

// Helper to generate a preview for a specific item being edited
export const generatePreview = (schemaFilename: string, sectionData: any, fullState: ProjectState): string => {
    const sectionName = sectionData._sectionName || sectionData.name || 'preview';

    // Create a mock state that overrides the specific config with just this section
    // We clone the state to avoid mutating the original
    const mockState = {
        ...fullState,
        configs: {
            ...fullState.configs,
            [schemaFilename]: {
                filename: `${schemaFilename}.conf`,
                sections: [{
                    id: 'preview',
                    name: sectionName,
                    type: sectionData.type || 'unknown', // DynamicForm might not have type in data directly if it's passed separately
                    options: sectionData
                }]
            }
        }
    };

    // Fix for section type: sectionData from DynamicForm usually contains options.
    // The type is passed in SchemaEngine to the form, but the form data itself might not have it if it's not a field.
    // We need to look up the type from schema or assume it's passed in sectionData if we added it.
    // However, DynamicForm splits _sectionName and options.
    // When calling generatePreview, we should ensure sectionData is structured correctly (options + name + type).

    // Actually, distinct handling per type might be needed

    if (schemaFilename === 'pjsip') {
        // generatePjsipConf handles the structure.
        // We need to make sure the mockState has the correct structure for pjsip-generator to work.
        // pjsip-generator expects: section.name, section.type, section.options
        // The mock above constructs exactly that.
        // But we need to filter the output to show relevant parts.
        const fullContent = generatePjsipConf(mockState);

        // PJSIP generator adds default transport. We might want to strip that if we are just previewing an endpoint.
        // But maybe it's fine to show it.
        // Ideally we just want the block for [sectionName] and related [auth]/[aor].

        return filterConfigForSection(fullContent, sectionName);
    }

    if (schemaFilename === 'extensions') {
        // This usually refers to 'extensions.conf' but specifically the 'extensions' config module (extensions vs dialplan)
        // generateExtensionsConf uses configs['extensions']
        const fullContent = generateExtensionsConf(mockState);
        return filterConfigForSection(fullContent, 'from-internal'); // Extensions are usually in [from-internal]
    }

    if (schemaFilename === 'ivr') {
        // IVR menus are generated into extensions.conf by generateExtensionsConf
        // We put the IVR config into the mock state
        // And call generateExtensionsConf
        const fullContent = generateExtensionsConf(mockState);
        return filterConfigForSection(fullContent, sectionName);
    }

    // Generic
    return generateGenericConf({
        filename: `${schemaFilename}.conf`,
        sections: [{
            id: 'preview',
            name: sectionName,
            type: sectionData.type || 'unknown',
            options: sectionData.options || sectionData
        }]
    });
};

function filterConfigForSection(content: string, sectionName: string): string {
    // If the content is small, just return it.
    // However, PJSIP generator often adds a default transport block which confuses users previewing an endpoint.

    const lines = content.split('\n');
    const filteredLines: string[] = [];
    let skipping = false;

    // Basic heuristic: logic specific to PJSIP default transport removal
    // If we see [transport-udp] and it's NOT the sectionName, skip it until next section or end.

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
            const currentSectionName = trimmed.slice(1, -1);

            // Check if this is the default transport block
            if (currentSectionName === 'transport-udp' && sectionName !== 'transport-udp') {
                skipping = true;
            }
            // Check if this is a header for default transport (comment block)
            // But comments are hard to track perfectly.
            // Let's just track sections.
            else {
                skipping = false;
            }
        }

        // Also skip the decorative comment block for default transport if we can identify it
        // The generator uses:
        // ; ============================
        // ; Default Transport
        // ; ============================
        if (trimmed === '; Default Transport' && sectionName !== 'transport-udp') {
            // Remove the previous line if it was separator
            if (filteredLines.length > 0 && filteredLines[filteredLines.length - 1].trim() === '; ============================') {
                filteredLines.pop();
            }
            skipping = true;
            // We also want to skip the next line which is separator
            // But the loop will handle it if we set skipping=true and don't push?
            // Actually, the loop just checks sections. We need to be smarter.
        }

        // Simpler approach: 
        // 1. Identify start/end of [transport-udp] block and remove it if sectionName != 'transport-udp'
    }

    // Re-implementation with regex replacement for known default transport block
    if (sectionName !== 'transport-udp') {
        const defaultTransportPattern = /; =+[\r\n]+; Default Transport[\r\n]+; =+[\r\n]+\[transport-udp\][\s\S]*?(\n\n|$)/g;
        content = content.replace(defaultTransportPattern, '');
    }

    return content.trim();
}
