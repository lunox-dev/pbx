import { Edge, Node } from "@xyflow/react";

export interface ProjectMeta {
    name: string;
    description: string;
    version: string;
    createdAt: string;
    updatedAt: string;
}

export interface ConfigOption {
    name: string;
    value: string | number | boolean | string[];
}

export interface ConfigSection {
    id: string;
    type: string; // e.g., 'endpoint', 'aor', 'auth'
    name: string; // The section name in [brackets]
    options: Record<string, any>; // Key-value pairs of options
}

export interface ConfigFile {
    filename: string; // e.g., 'pjsip.conf'
    sections: ConfigSection[];
}

export interface DialPlanState {
    nodes: Node[];
    edges: Edge[];
}

export interface ProjectState {
    meta: ProjectMeta;
    configs: Record<string, ConfigFile>; // Keyed by filename (e.g., 'pjsip')
    dialplan: DialPlanState;
}
