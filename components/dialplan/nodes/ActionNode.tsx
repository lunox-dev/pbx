import { Handle, Position, useReactFlow } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useStore } from '@/lib/store';

const applications = [
    "NoOp", "Verbose", "Answer", "Playback", "Background", "Dial", "Hangup", "Goto", "GotoIf", "Queue", "VoiceMail"
];

export function ActionNode({ data, id }: { data: any; id: string }) {
    const { deleteElements } = useReactFlow();
    const { configs } = useStore();

    const handleDelete = () => {
        deleteElements({ nodes: [{ id }] });
    };

    // Get available queues and sounds
    const queues = configs['queues']?.sections.map(s => s.name) || [];
    const sounds = configs['sounds']?.sections.map(s => s.options.filename) || [];

    const renderDataField = () => {
        const app = data.app || "NoOp";

        if (app === "Queue" && queues.length > 0) {
            return (
                <Select defaultValue={data.args} onValueChange={(val) => data.args = val}>
                    <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Select Queue" />
                    </SelectTrigger>
                    <SelectContent>
                        {queues.map(queue => (
                            <SelectItem key={queue} value={queue}>{queue}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            );
        }

        if ((app === "Playback" || app === "Background") && sounds.length > 0) {
            return (
                <Select defaultValue={data.args} onValueChange={(val) => data.args = val}>
                    <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Select Sound" />
                    </SelectTrigger>
                    <SelectContent>
                        {sounds.map(sound => (
                            <SelectItem key={sound} value={sound}>{sound}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            );
        }

        return (
            <Input
                id="args"
                defaultValue={data.args}
                className="h-8 text-xs"
                placeholder="Arguments"
                onChange={(evt) => data.args = evt.target.value}
            />
        );
    };

    return (
        <Card className="min-w-[200px] border-l-4 border-l-blue-500">
            <Handle type="target" position={Position.Top} className="w-3 h-3 bg-blue-500" />
            <CardHeader className="p-3 pb-1">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Application</CardTitle>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleDelete}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-1 space-y-2">
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="app">App</Label>
                    <Select defaultValue={data.app || "NoOp"} onValueChange={(val) => data.app = val}>
                        <SelectTrigger className="h-8 text-xs">
                            <SelectValue placeholder="Select App" />
                        </SelectTrigger>
                        <SelectContent>
                            {applications.map(app => (
                                <SelectItem key={app} value={app}>{app}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="args">Data</Label>
                    {renderDataField()}
                </div>
            </CardContent>
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-blue-500" />
        </Card>
    );
}
