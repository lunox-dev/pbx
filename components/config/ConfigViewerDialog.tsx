
import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Copy, Download } from "lucide-react";
import { useStore } from "@/lib/store";
import { generateConfigContent } from "@/lib/config-generator";
import { saveAs } from "file-saver";

interface ConfigViewerDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultFile?: string;
}

export function ConfigViewerDialog({ open, onOpenChange, defaultFile }: ConfigViewerDialogProps) {
    const store = useStore();
    const [selectedFile, setSelectedFile] = useState<string>(defaultFile || "pjsip.conf");

    // Gather all potential filenames
    const files = useMemo(() => {
        const set = new Set<string>();
        // Always include core files
        set.add("pjsip.conf");
        set.add("extensions.conf");

        // Add others from store
        Object.values(store.configs).forEach(c => {
            if (c.filename) set.add(c.filename);
        });

        return Array.from(set).sort();
    }, [store.configs]);

    const content = useMemo(() => {
        return generateConfigContent(selectedFile, store);
    }, [selectedFile, store]);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
    };

    const handleDownload = () => {
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        saveAs(blob, selectedFile);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Configuration Viewer</DialogTitle>
                    <DialogDescription>
                        View the generated Asterisk configuration files.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex items-center gap-2 py-2">
                    <Select value={selectedFile} onValueChange={setSelectedFile}>
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="Select file" />
                        </SelectTrigger>
                        <SelectContent>
                            {files.map(f => (
                                <SelectItem key={f} value={f}>{f}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <div className="flex-1" />
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                </div>

                <div className="flex-1 overflow-auto border rounded-md bg-muted/30 p-4">
                    <pre className="text-xs font-mono whitespace-pre-wrap text-foreground">
                        {content}
                    </pre>
                </div>
            </DialogContent>
        </Dialog>
    );
}
