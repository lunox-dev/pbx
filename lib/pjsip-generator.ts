import { ProjectState } from "./types";

export const generatePjsipConf = (state: ProjectState): string => {
    const config = state.configs['pjsip'];
    if (!config) return "";

    let content = "";

    // Check if any transport exists
    const hasTransport = config.sections.some(s => s.type === 'transport');

    if (!hasTransport) {
        content += `; ============================\n`;
        content += `; Default Transport\n`;
        content += `; ============================\n`;
        content += `[transport-udp]\n`;
        content += `type=transport\n`;
        content += `protocol=udp\n`;
        content += `bind=0.0.0.0:5060\n\n`;
    }

    const generatedAuths: Set<string> = new Set();
    const generatedAors: Set<string> = new Set();

    config.sections.forEach(section => {
        let sectionName = section.name;

        // Handle Endpoint specific logic
        if (section.type === 'endpoint') {
            const { username, password, max_contacts, ...otherOptions } = section.options;

            // Logic: Use SIP Username as the section name if available and valid
            if (isValidValue(username)) {
                sectionName = username;
            }

            // Add decorative header
            content += `; ============================\n`;
            content += `; Extension ${sectionName}\n`;
            content += `; ============================\n\n`;

            // Start section with potentially renamed sectionName
            content += `[${sectionName}]\n`;
            content += `type=${section.type}\n`;

            // Auto-generate Auth reference
            const hasAuth = !!(username && password && isValidValue(username) && isValidValue(password));

            // NAMING CONVENTION: Auth = [7000-auth]
            const authSectionName = `${sectionName}-auth`;

            // Auto-generate AOR
            let validMaxContacts = 1;
            if (max_contacts !== undefined && max_contacts !== "" && max_contacts !== null) {
                const num = Number(max_contacts);
                if (!Number.isNaN(num)) {
                    validMaxContacts = num;
                }
            }

            const hasAor = true;
            // NAMING CONVENTION: AOR = [7000] (Same as endpoint)
            const aorSectionName = sectionName;

            const optionsToPrint = { ...otherOptions };

            // Inject the references using the CLEAN names
            if (hasAuth && !optionsToPrint.auth) {
                optionsToPrint.auth = authSectionName;
                if (!generatedAuths.has(authSectionName)) {
                    generatedAuths.add(authSectionName);
                }
            }

            if (hasAor && !optionsToPrint.aors) {
                optionsToPrint.aors = aorSectionName;
                if (!generatedAors.has(aorSectionName)) {
                    // Note: We track AORs by name to check if *we generated it*.
                    // Since AOR name == Endpoint name, simple set check works perfectly.
                    generatedAors.add(aorSectionName);
                }
            }

            // Print options
            Object.entries(optionsToPrint).forEach(([key, value]) => {
                if (isValidValue(value)) {
                    if (Array.isArray(value)) {
                        value.forEach(v => {
                            if (isValidValue(v)) content += `${key}=${v}\n`;
                        });
                    } else {
                        content += `${key}=${value}\n`;
                    }
                }
            });

            // Append Auto-Generated Sections

            if (hasAuth && generatedAuths.has(authSectionName)) {
                content += `\n[${authSectionName}]\n`;
                content += `type=auth\n`;
                content += `auth_type=userpass\n`;
                // Auth username must match what the phone sends
                content += `username=${username}\n`;
                content += `password=${password}\n`;
            }

            if (hasAor && generatedAors.has(aorSectionName)) {
                // Here we output [7000] again, but with type=aor
                content += `\n[${aorSectionName}]\n`;
                content += `type=aor\n`;
                content += `max_contacts=${validMaxContacts}\n`;
            }

        } else {
            // Standard section printing for non-endpoints
            content += `[${section.name}]\n`;
            content += `type=${section.type}\n`;

            Object.entries(section.options).forEach(([key, value]) => {
                if (isValidValue(value)) {
                    if (Array.isArray(value)) {
                        value.forEach(v => {
                            if (isValidValue(v)) content += `${key}=${v}\n`;
                        });
                    } else {
                        content += `${key}=${value}\n`;
                    }
                }
            });
        }
        content += '\n';
    });

    return content;
};

// Helper to check for valid config values (not null, not undefined, not NaN, not "null")
function isValidValue(value: any): boolean {
    if (value === undefined || value === null || value === "") return false;
    if (typeof value === 'number' && Number.isNaN(value)) return false;
    if (String(value).trim() === 'null') return false;
    if (String(value).trim() === 'NaN') return false;
    return true;
}
