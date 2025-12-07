import { useCallback } from 'react';
import {
    ReactFlow,
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    Node,
    BackgroundVariant,
    Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

import { StartNode } from './nodes/StartNode';
import { ActionNode } from './nodes/ActionNode';

const nodeTypes = {
    start: StartNode,
    action: ActionNode,
};

export function DialPlanEditor() {
    const { dialplan, onNodesChange, onEdgesChange, onConnect, addNode } = useStore();

    const handleAddNode = (type: string) => {
        const id = crypto.randomUUID();
        const newNode: Node = {
            id,
            type,
            position: { x: 250, y: 250 },
            data: { label: `New ${type}` },
        };
        addNode(newNode);
    };

    return (
        <div className="h-[calc(100vh-4rem)] w-full border rounded-lg bg-background">
            <ReactFlow
                nodes={dialplan.nodes}
                edges={dialplan.edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
            >
                <Controls />
                <MiniMap />
                <Background variant={BackgroundVariant.Dots} gap={12} size={1} />

                <Panel position="top-right" className="bg-card p-2 rounded shadow-md border flex gap-2">
                    <Button size="sm" onClick={() => handleAddNode('start')}>Add Context</Button>
                    <Button size="sm" onClick={() => handleAddNode('action')}>Add Action</Button>
                </Panel>
            </ReactFlow>
        </div>
    );
}
