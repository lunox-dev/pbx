"use client";

import { useMemo, useEffect } from "react";
import {
    ReactFlow,
    ReactFlowProvider,
    Node,
    Edge,
    Background,
    Controls,
    MiniMap,
    BackgroundVariant,
    useNodesState,
    useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useStore } from "@/lib/store";
import { Phone, Users, Clock, MessageSquare, PhoneCall, PhoneForwarded } from "lucide-react";

// Node types for different config items
const nodeTypes = {
    ivr: { icon: Phone, color: "#3b82f6" },
    queue: { icon: Users, color: "#10b981" },
    announcement: { icon: MessageSquare, color: "#f59e0b" },
    timecondition: { icon: Clock, color: "#8b5cf6" },
    ringgroup: { icon: PhoneCall, color: "#ec4899" },
    extension: { icon: PhoneForwarded, color: "#6366f1" },
};

interface DestinationWithLabel {
    dest: string;
    label?: string;
    digit?: string;
}

interface CallFlowNode {
    id: string;
    type: string;
    label: string;
    description?: string;
    destinations: DestinationWithLabel[];
}

export function CallFlowVisualization() {
    const { configs } = useStore();

    // Parse all configurations and build flow nodes
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

    useEffect(() => {
        const flowNodes: CallFlowNode[] = [];
        const nodeMap = new Map<string, CallFlowNode>();

        // Helper to parse destination string
        const parseDestination = (dest: string): { context: string; extension: string } | null => {
            if (!dest) return null;
            const parts = dest.split(",");
            return parts.length >= 2 ? { context: parts[0], extension: parts[1] } : null;
        };

        // Helper to find or create node
        const getOrCreateNode = (id: string, type: string, label: string, description?: string): CallFlowNode => {
            if (!nodeMap.has(id)) {
                const node: CallFlowNode = { id, type, label, description, destinations: [] };
                nodeMap.set(id, node);
                flowNodes.push(node);
            }
            return nodeMap.get(id)!;
        };

        console.log('All configs:', Object.keys(configs));
        console.log('IVR config:', configs.ivr);

        // Process IVRs with digit labels
        if (configs.ivr?.sections) {
            configs.ivr.sections.forEach(section => {
                const node = getOrCreateNode(
                    `ivr-${section.name}`,
                    "ivr",
                    section.name,
                    "IVR Menu"
                );

                // Parse IVR options
                if (section.options.options) {
                    try {
                        let options;
                        // Check if it's already an object/array or a string
                        if (typeof section.options.options === 'string') {
                            options = JSON.parse(section.options.options);
                        } else {
                            options = section.options.options;
                        }

                        if (Array.isArray(options)) {
                            options.forEach((opt: any) => {
                                if (opt.digit && opt.destination) {
                                    node.destinations.push({
                                        dest: opt.destination,
                                        label: `Press ${opt.digit}`,
                                        digit: opt.digit
                                    });
                                }
                            });
                        } else if (typeof options === 'object') {
                            // Handle object format {digit: destination}
                            Object.entries(options).forEach(([digit, dest]: [string, any]) => {
                                if (dest) {
                                    node.destinations.push({
                                        dest: dest,
                                        label: `Press ${digit}`,
                                        digit: digit
                                    });
                                }
                            });
                        }
                    } catch (e) {
                        // Silently ignore parse errors
                    }
                }

                // Add timeout and invalid destinations with labels
                if (section.options.timeout_destination) {
                    node.destinations.push({
                        dest: section.options.timeout_destination,
                        label: "Timeout",
                        digit: "timeout"
                    });
                }
                if (section.options.invalid_destination) {
                    node.destinations.push({
                        dest: section.options.invalid_destination,
                        label: "Invalid",
                        digit: "invalid"
                    });
                }
            });
        }

        // Process Queues
        if (configs.queues?.sections) {
            configs.queues.sections.forEach(section => {
                if (section.type === "queue") {
                    getOrCreateNode(
                        `queue-${section.name}`,
                        "queue",
                        section.name,
                        section.options.description || "Call Queue"
                    );
                }
            });
        }

        // Process Announcements
        if (configs.announcements?.sections) {
            configs.announcements.sections.forEach(section => {
                const node = getOrCreateNode(
                    `announcement-${section.name}`,
                    "announcement",
                    section.name,
                    "Announcement"
                );

                if (section.options.destination) {
                    node.destinations.push({ dest: section.options.destination });
                }
            });
        }

        // Process Time Conditions
        if (configs.timeconditions?.sections) {
            configs.timeconditions.sections.forEach(section => {
                const node = getOrCreateNode(
                    `timecondition-${section.name}`,
                    "timecondition",
                    section.name,
                    section.options.description || "Time Condition"
                );

                if (section.options.match_destination) {
                    node.destinations.push({
                        dest: section.options.match_destination,
                        label: "Match"
                    });
                }
                if (section.options.nomatch_destination) {
                    node.destinations.push({
                        dest: section.options.nomatch_destination,
                        label: "No Match"
                    });
                }
            });
        }

        // Process Ring Groups
        if (configs.ringgroups?.sections) {
            configs.ringgroups.sections.forEach(section => {
                const node = getOrCreateNode(
                    `ringgroup-${section.name}`,
                    "ringgroup",
                    section.name,
                    section.options.description || "Ring Group"
                );

                if (section.options.destination) {
                    node.destinations.push({ dest: section.options.destination });
                }
            });
        }

        // Create destination nodes for referenced items
        flowNodes.forEach(node => {
            node.destinations.forEach(destObj => {
                const parsed = parseDestination(destObj.dest);
                if (!parsed) return;

                const destId = `${parsed.context}-${parsed.extension}`;

                // Check if destination already exists
                if (!nodeMap.has(destId)) {
                    // First, try to find if a node with this extension name already exists
                    const existingNode = Array.from(nodeMap.values()).find(n =>
                        n.label === parsed.extension && n.type !== 'extension'
                    );

                    if (existingNode) {
                        // Don't create a duplicate, just skip
                        console.log(`Skipping duplicate node creation for ${parsed.extension}, already exists as ${existingNode.id}`);
                        return;
                    }

                    // Determine type from context
                    let type = "extension";
                    if (parsed.context.includes("queue")) type = "queue";
                    else if (parsed.context.includes("ivr")) type = "ivr";
                    else if (parsed.context.includes("announcement")) type = "announcement";
                    else if (parsed.context.includes("group")) type = "ringgroup";
                    else if (parsed.context.includes("time")) type = "timecondition";

                    getOrCreateNode(destId, type, parsed.extension, parsed.context);
                }
            });
        });

        // Convert to React Flow nodes and edges
        const reactFlowNodes: Node[] = [];
        const reactFlowEdges: Edge[] = [];

        // Layout nodes in a hierarchical structure
        const levels = new Map<string, number>();
        const visited = new Set<string>();

        // BFS to assign levels
        const assignLevels = (nodeId: string, level: number) => {
            if (visited.has(nodeId)) return;
            visited.add(nodeId);
            levels.set(nodeId, Math.max(levels.get(nodeId) || 0, level));

            const node = nodeMap.get(nodeId);
            if (node) {
                node.destinations.forEach(destObj => {
                    const parsed = parseDestination(destObj.dest);
                    if (parsed) {
                        const destId = `${parsed.context}-${parsed.extension}`;
                        assignLevels(destId, level + 1);
                    }
                });
            }
        };

        // Start from IVRs and time conditions (entry points)
        flowNodes.forEach(node => {
            if (node.type === "ivr" || node.type === "timecondition") {
                assignLevels(node.id, 0);
            }
        });

        // Assign remaining nodes
        flowNodes.forEach(node => {
            if (!levels.has(node.id)) {
                assignLevels(node.id, 0);
            }
        });

        // Position nodes
        const levelCounts = new Map<number, number>();
        flowNodes.forEach(node => {
            const level = levels.get(node.id) || 0;
            const count = levelCounts.get(level) || 0;
            levelCounts.set(level, count + 1);

            const x = level * 300 + 50;
            const y = count * 150 + 50;

            const nodeConfig = nodeTypes[node.type as keyof typeof nodeTypes] || nodeTypes.extension;
            const Icon = nodeConfig.icon;

            reactFlowNodes.push({
                id: node.id,
                type: "default",
                position: { x, y },
                data: {
                    label: (
                        <div className="flex items-center gap-2 px-3 py-2">
                            <Icon className="h-4 w-4" style={{ color: nodeConfig.color }} />
                            <div>
                                <div className="font-semibold text-sm">{node.label}</div>
                                {node.description && (
                                    <div className="text-xs text-muted-foreground">{node.description}</div>
                                )}
                            </div>
                        </div>
                    ),
                },
                style: {
                    background: "white",
                    border: `2px solid ${nodeConfig.color}`,
                    borderRadius: "8px",
                    padding: 0,
                },
            });
        });

        // Create edges with labels
        flowNodes.forEach(node => {
            node.destinations.forEach((destObj, index) => {
                const parsed = parseDestination(destObj.dest);
                if (!parsed) return;

                const destId = `${parsed.context}-${parsed.extension}`;

                // Find the actual target node - could be by destId or by matching extension name
                let targetNode = nodeMap.get(destId);
                if (!targetNode) {
                    // Try to find by extension name
                    targetNode = Array.from(nodeMap.values()).find(n =>
                        n.label === parsed.extension && n.type !== 'extension'
                    );
                }

                if (targetNode) {
                    reactFlowEdges.push({
                        id: `${node.id}-${targetNode.id}-${index}`,
                        source: node.id,
                        target: targetNode.id,
                        label: destObj.label,
                        animated: true,
                        style: { stroke: "#94a3b8", strokeWidth: 2 },
                        labelStyle: {
                            fill: '#1e293b',
                            fontWeight: 600,
                            fontSize: 11,
                        },
                        labelBgStyle: {
                            fill: '#f1f5f9',
                            fillOpacity: 0.9,
                        },
                        labelBgPadding: [4, 4] as [number, number],
                        labelBgBorderRadius: 4,
                    });
                }
            });
        });

        console.log('Final flow nodes:', flowNodes);
        console.log('Final edges:', reactFlowEdges);

        setNodes(reactFlowNodes);
        setEdges(reactFlowEdges);
    }, [configs, setNodes, setEdges]);

    if (nodes.length === 0) {
        return (
            <div className="flex items-center justify-center h-[600px] border-2 border-dashed rounded-lg">
                <div className="text-center">
                    <Phone className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Call Flow Configured</h3>
                    <p className="text-muted-foreground">
                        Configure IVRs, Queues, Announcements, or Time Conditions to see your call flow
                    </p>
                </div>
            </div>
        );
    }

    return (
        <ReactFlowProvider>
            <div className="h-[600px] border rounded-lg overflow-hidden">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    fitView
                    attributionPosition="bottom-left"
                    nodesDraggable={true}
                    nodesConnectable={false}
                    elementsSelectable={true}
                >
                    <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                    <Controls />
                    <MiniMap />
                </ReactFlow>
            </div>
        </ReactFlowProvider>
    );
}
