import { DialPlanState } from "./types";
import { Edge, Node } from "@xyflow/react";

// We need to update the function signature to accept ProjectState
export const generateExtensionsConf = (state: any): string => {
    const { dialplan, configs } = state;
    let content = "";

    // Visual Dial Plan Contexts
    const startNodes = dialplan.nodes.filter((n: any) => n.type === 'start');
    startNodes.forEach((startNode: any) => {
        const contextName = startNode.data.label || 'default';
        content += `[${contextName}]\n`;

        let currentNodeId = startNode.id;
        let priority = 1;
        let nextEdge = dialplan.edges.find((e: any) => e.source === currentNodeId);

        while (nextEdge) {
            const nextNode = dialplan.nodes.find((n: any) => n.id === nextEdge?.target);
            if (!nextNode) break;

            if (nextNode.type === 'action') {
                const app = nextNode.data.app || 'NoOp';
                const args = nextNode.data.args || '';
                content += `exten => s,${priority},${app}(${args})\n`;
                priority++;
            }
            currentNodeId = nextNode.id;
            nextEdge = dialplan.edges.find((e: any) => e.source === currentNodeId);
        }
        content += `exten => s,${priority},Hangup()\n\n`;
    });

    // IVR Contexts
    const ivrConfig = configs['ivr'];
    if (ivrConfig) {
        ivrConfig.sections.forEach((section: any) => {
            const menuName = section.name;
            const announcement = section.options.announcement;
            const timeout = section.options.timeout || 10;
            const directDial = section.options.direct_dial;
            const options = section.options.options;

            content += `[${menuName}]\n`;
            if (announcement) {
                content += `exten => s,1,Background(${announcement})\n`;
            } else {
                content += `exten => s,1,NoOp(No Announcement)\n`;
            }

            content += `exten => s,n,WaitExten(${timeout})\n`;

            if (options) {
                // Handle both old string format and new array format
                let optionsArray: Array<{ digit: string, destination: string }> = [];

                if (typeof options === 'string') {
                    // Old format: "1:Sales, 2:Support"
                    const pairs = options.split(',').map((p: string) => p.trim());
                    pairs.forEach((pair: string) => {
                        const [digit, destination] = pair.split(':').map((s: string) => s.trim());
                        if (digit && destination) {
                            optionsArray.push({ digit, destination });
                        }
                    });
                } else if (Array.isArray(options)) {
                    // New format: [{digit: "1", destination: "ext-queues,abc,1"}]
                    optionsArray = options.filter((opt: any) => opt.digit && opt.destination);
                } else if (typeof options === 'object') {
                    // Parse JSON string if needed
                    try {
                        const parsed = JSON.parse(JSON.stringify(options));
                        if (Array.isArray(parsed)) {
                            optionsArray = parsed.filter((opt: any) => opt.digit && opt.destination);
                        }
                    } catch (e) {
                        // Ignore parse errors
                    }
                }

                // Generate dialplan for each option
                optionsArray.forEach(({ digit, destination }) => {
                    // Parse destination: "ext-queues,abc,1" -> context: ext-queues, exten: abc, priority: 1
                    const destParts = destination.split(',');
                    if (destParts.length >= 2) {
                        const context = destParts[0];
                        const exten = destParts[1];
                        const priority = destParts[2] || '1';
                        content += `exten => ${digit},1,Goto(${context},${exten},${priority})\n`;
                    } else {
                        // Fallback: assume it's a context name
                        content += `exten => ${digit},1,Goto(${destination},s,1)\n`;
                    }
                });
            }

            if (directDial) {
                content += `exten => _XXXX,1,Goto(from-internal,\${EXTEN},1)\n`;
            }

            content += `exten => i,1,Playback(invalid)\n`;
            content += `exten => i,n,Goto(s,1)\n`;
            content += `exten => t,1,Playback(vm-goodbye)\n`;
            content += `exten => t,n,Hangup()\n\n`;
        });
    }

    // Extensions from Config
    const extensionsConfig = configs['extensions'];
    const pjsipConfig = configs['pjsip']; // Access PJSIP config for resolution

    if (extensionsConfig && extensionsConfig.sections && extensionsConfig.sections.length > 0) {
        content += `[from-internal]\n`;
        extensionsConfig.sections.forEach((section: any) => {
            const ext = section.options.extension;
            let endpoint = section.options.pjsip_endpoint;

            // Resolve Endpoint Name if possible
            if (endpoint && pjsipConfig && pjsipConfig.sections) {
                const pjsipSection = pjsipConfig.sections.find((s: any) => s.name === endpoint);
                if (pjsipSection && pjsipSection.options.username && isValidValue(pjsipSection.options.username)) {
                    endpoint = pjsipSection.options.username;
                }
            }

            if (ext) {
                if (endpoint) {
                    content += `exten => ${ext},1,Dial(PJSIP/${endpoint},20)\n`;
                    content += `exten => ${ext},2,Hangup()\n`;
                } else {
                    // Fallback for extensions without explicit endpoint (maybe custom?)
                    content += `exten => ${ext},1,NoOp(Extension ${ext})\n`;
                    content += `exten => ${ext},n,Hangup()\n`;
                }
            }
        });
        content += `\n`;
    }

    return content;
};

// Helper must be duplicated or imported. 
// Since this is a separate file and isValidValue is simple, I'll inline a simple check or export it from types/utils later.
// For now, inline simple check to avoid import circularity or breaking changes.
function isValidValue(value: any): boolean {
    if (value === undefined || value === null || value === "") return false;
    if (String(value).trim() === 'null') return false;
    return true;
}
