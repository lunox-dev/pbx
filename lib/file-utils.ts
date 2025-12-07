import { saveAs } from 'file-saver';
import JSZip from 'jszip';
import { ProjectState } from './types';
import { generateConfigContent } from './config-generator';

export const saveProjectToFile = (state: ProjectState) => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    saveAs(blob, `${state.meta.name.replace(/\s+/g, '_').toLowerCase()}.json`);
};

export const loadProjectFromFile = (file: File): Promise<ProjectState> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = JSON.parse(e.target?.result as string);
                // Basic validation could go here
                resolve(json as ProjectState);
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = reject;
        reader.readAsText(file);
    });
};

export const exportConfigsToZip = async (state: ProjectState) => {
    const zip = new JSZip();

    // Add config files
    // We iterate over keys in configs, plus we ensure extensions.conf is generated
    const configKeys = Object.keys(state.configs);

    // Explicitly handle known special files if they are not in configs
    // But usually they are.

    configKeys.forEach(key => {
        const filename = state.configs[key].filename;
        const content = generateConfigContent(filename, state);
        zip.file(filename, content);
    });

    // Ensure extensions.conf is present (it might be generated even if not in configs, e.g. from Visual Dialplan)
    // generateConfigContent('extensions.conf', state) handles dialplan + configs['extensions']
    // If it wasn't in configKeys (only if configs['extensions'] is missing), we force it.
    if (!state.configs['extensions']) {
        zip.file('extensions.conf', generateConfigContent('extensions.conf', state));
    }

    // Force PJSIP generation if missing from configs but needed? 
    // Usually configs['pjsip'] exists if initialized.

    // Add Project JSON
    zip.file('project.json', JSON.stringify(state, null, 2));

    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, `${state.meta.name.replace(/\s+/g, '_').toLowerCase()}_configs.zip`);
};
