
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { generatePreview } from "@/lib/config-generator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

interface ConfigPreviewProps {
    schemaFilename: string;
    sectionType: string;
    data: any;
}

export function ConfigPreview({ schemaFilename, sectionType, data }: ConfigPreviewProps) {
    const store = useStore();
    const [previewContent, setPreviewContent] = useState("");

    useEffect(() => {
        // Enforce type in data if missing
        const sectionData = { ...data, type: sectionType };

        // Generate preview
        const content = generatePreview(schemaFilename, sectionData, store);
        setPreviewContent(content);
    }, [data, schemaFilename, sectionType, store]);

    const handleCopy = () => {
        navigator.clipboard.writeText(previewContent);
    };

    return (
        <Card className="h-full flex flex-col bg-muted/30 border-l rounded-none border-0">
            <CardHeader className="py-3 px-4 flex flex-row items-center justify-between space-y-0 pb-2 bg-muted/50">
                <CardTitle className="text-sm font-medium">Config Preview</CardTitle>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy} title="Copy to clipboard">
                    <Copy className="h-3 w-3" />
                </Button>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-auto">
                <pre className="p-4 text-xs font-mono whitespace-pre-wrap text-muted-foreground">
                    {previewContent}
                </pre>
            </CardContent>
        </Card>
    );
}
