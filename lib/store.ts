import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ProjectState, ProjectMeta, ConfigFile, ConfigSection } from './types';
import { Edge, Node, OnNodesChange, OnEdgesChange, applyNodeChanges, applyEdgeChanges, addEdge, Connection } from '@xyflow/react';

interface AppState extends ProjectState {
    // Project Actions
    setProjectMeta: (meta: Partial<ProjectMeta>) => void;
    loadProject: (state: ProjectState) => void;
    resetProject: () => void;

    // Config Actions
    addConfigSection: (filename: string, section: ConfigSection) => void;
    updateConfigSection: (filename: string, sectionId: string, updates: Partial<ConfigSection>) => void;
    removeConfigSection: (filename: string, sectionId: string) => void;
    duplicateConfigSection: (filename: string, sourceSectionId: string, newSectionName: string, uniqueFieldUpdates: Record<string, any>) => void;

    // DialPlan Actions
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onConnect: (connection: Connection) => void;
    addNode: (node: Node) => void;
}

const initialState: ProjectState = {
    meta: {
        name: 'Untitled Project',
        description: 'New Asterisk Configuration Project',
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    configs: {
        'pjsip': { filename: 'pjsip.conf', sections: [] },
        'extensions': { filename: 'extensions.conf', sections: [] },
        'queues': { filename: 'queues.conf', sections: [] },
        'voicemail': { filename: 'voicemail.conf', sections: [] },
        'manager': { filename: 'manager.conf', sections: [] },
        'http': { filename: 'http.conf', sections: [] },
        'asterisk': { filename: 'asterisk.conf', sections: [] },
        'announcements': { filename: 'announcements.conf', sections: [] },
        'timeconditions': { filename: 'timeconditions.conf', sections: [] },
        'ringgroups': { filename: 'ringgroups.conf', sections: [] },
        'musiconhold': { filename: 'musiconhold.conf', sections: [] },
        'ivr': { filename: 'ivr.conf', sections: [] },
    },
    dialplan: {
        nodes: [],
        edges: [],
    },
};

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            ...initialState,

            setProjectMeta: (meta) => set((state) => ({
                meta: { ...state.meta, ...meta, updatedAt: new Date().toISOString() }
            })),

            loadProject: (projectState) => set({ ...projectState }),

            resetProject: () => set({ ...initialState }),

            addConfigSection: (filename, section) => set((state) => {
                const config = state.configs[filename] || { filename: `${filename}.conf`, sections: [] };
                return {
                    configs: {
                        ...state.configs,
                        [filename]: {
                            ...config,
                            sections: [...config.sections, section]
                        }
                    }
                };
            }),

            updateConfigSection: (filename, sectionId, updates) => set((state) => {
                const config = state.configs[filename];
                if (!config) return state;
                return {
                    configs: {
                        ...state.configs,
                        [filename]: {
                            ...config,
                            sections: config.sections.map((s) => s.id === sectionId ? { ...s, ...updates } : s)
                        }
                    }
                };
            }),

            removeConfigSection: (filename, sectionId) => set((state) => {
                const config = state.configs[filename];
                if (!config) return state;
                return {
                    configs: {
                        ...state.configs,
                        [filename]: {
                            ...config,
                            sections: config.sections.filter((s) => s.id !== sectionId)
                        }
                    }
                };
            }),

            duplicateConfigSection: (filename, sourceSectionId, newSectionName, uniqueFieldUpdates) => set((state) => {
                const config = state.configs[filename];
                if (!config) return state;

                const sourceSection = config.sections.find((s) => s.id === sourceSectionId);
                if (!sourceSection) return state;

                const newSection: ConfigSection = {
                    id: `${filename}-${Date.now()}`,
                    type: sourceSection.type,
                    name: newSectionName,
                    options: {
                        ...sourceSection.options,
                        ...uniqueFieldUpdates,
                    },
                };

                return {
                    configs: {
                        ...state.configs,
                        [filename]: {
                            ...config,
                            sections: [...config.sections, newSection]
                        }
                    }
                };
            }),

            onNodesChange: (changes) => set((state) => ({
                dialplan: {
                    ...state.dialplan,
                    nodes: applyNodeChanges(changes, state.dialplan.nodes),
                },
            })),

            onEdgesChange: (changes) => set((state) => ({
                dialplan: {
                    ...state.dialplan,
                    edges: applyEdgeChanges(changes, state.dialplan.edges),
                },
            })),

            onConnect: (connection) => set((state) => ({
                dialplan: {
                    ...state.dialplan,
                    edges: addEdge(connection, state.dialplan.edges),
                },
            })),

            addNode: (node) => set((state) => ({
                dialplan: {
                    ...state.dialplan,
                    nodes: [...state.dialplan.nodes, node]
                }
            })),
        }),
        {
            name: 'asterisk-config-builder-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
