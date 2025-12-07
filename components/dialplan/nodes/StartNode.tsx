import { Handle, Position, useReactFlow } from '@xyflow/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export function StartNode({ data, id }: { data: any; id: string }) {
    const { deleteElements } = useReactFlow();

    const handleDelete = () => {
        deleteElements({ nodes: [{ id }] });
    };

    return (
        <Card className="min-w-[200px] border-l-4 border-l-green-500">
            <CardHeader className="p-3 pb-1">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Context Start</CardTitle>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleDelete}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="p-3 pt-1">
                <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="context">Context Name</Label>
                    <Input
                        id="context"
                        defaultValue={data.label}
                        className="h-8 text-xs"
                        onChange={(evt) => data.label = evt.target.value}
                    />
                </div>
                <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-green-500" />
            </CardContent>
        </Card>
    );
}
