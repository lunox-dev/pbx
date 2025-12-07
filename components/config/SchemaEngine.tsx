import { useState } from "react";
import { ConfigModuleSchema, SchemaSection } from "@/lib/schema-types";
import { useStore } from "@/lib/store";
import { DynamicForm } from "./DynamicForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit, Copy } from "lucide-react";
import { DuplicateDialog } from "./DuplicateDialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ConfigViewerDialog } from "./ConfigViewerDialog";
import { FileCode } from "lucide-react";

interface SchemaEngineProps {
    schema: ConfigModuleSchema;
}

export function SchemaEngine({ schema }: SchemaEngineProps) {
    const { configs, addConfigSection, updateConfigSection, removeConfigSection, duplicateConfigSection } = useStore();
    const [isEditing, setIsEditing] = useState(false);
    const [currentSectionType, setCurrentSectionType] = useState<string>(schema.sections[0]?.type || "");
    const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
    const [duplicateDialogOpen, setDuplicateDialogOpen] = useState(false);
    const [sectionToDuplicate, setSectionToDuplicate] = useState<any | null>(null);
    const [showConfigViewer, setShowConfigViewer] = useState(false);

    const config = configs[schema.filename] || { filename: `${schema.filename}.conf`, sections: [] };

    const handleAdd = () => {
        setEditingSectionId(null);
        setIsEditing(true);
    };

    const handleEdit = (sectionId: string, type: string) => {
        setEditingSectionId(sectionId);
        setCurrentSectionType(type);
        setIsEditing(true);
    };

    const handleDelete = (sectionId: string) => {
        if (confirm("Are you sure you want to delete this section?")) {
            removeConfigSection(schema.filename, sectionId);
        }
    };

    const handleSubmit = (data: any) => {
        const { _sectionName, ...options } = data;

        if (editingSectionId) {
            updateConfigSection(schema.filename, editingSectionId, {
                name: _sectionName,
                type: currentSectionType,
                options,
            });
        } else {
            addConfigSection(schema.filename, {
                id: crypto.randomUUID(),
                name: _sectionName,
                type: currentSectionType,
                options,
            });
        }
        setIsEditing(false);
    };

    const currentSchemaSection = schema.sections.find(s => s.type === currentSectionType);
    const editingData = editingSectionId
        ? config.sections.find(s => s.id === editingSectionId)
        : null;

    const initialFormData = editingData ? { _sectionName: editingData.name, ...editingData.options } : null;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{schema.title}</h2>
                    <p className="text-muted-foreground">Manage {schema.filename}.conf</p>
                </div>
                {!isEditing && (
                    <div className="flex gap-2">
                        <Select value={currentSectionType} onValueChange={setCurrentSectionType}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                                {schema.sections.map(s => (
                                    <SelectItem key={s.type} value={s.type}>{s.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button onClick={handleAdd}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add {currentSchemaSection?.label}
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => setShowConfigViewer(true)} title="View Complete Config">
                            <FileCode className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>

            {isEditing && currentSchemaSection ? (
                <DynamicForm
                    sectionSchema={currentSchemaSection}
                    initialData={initialFormData}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsEditing(false)}
                    schemaFilename={schema.filename}
                />
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {config.sections.map((section) => (
                        <Card key={section.id} className="relative group">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg">[{section.name}]</CardTitle>
                                        <CardDescription className="capitalize">{section.type}</CardDescription>
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button variant="ghost" size="icon" onClick={() => handleEdit(section.id, section.type)} title="Edit">
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => {
                                                setSectionToDuplicate(section);
                                                setDuplicateDialogOpen(true);
                                            }}
                                            title="Duplicate"
                                        >
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDelete(section.id)} title="Delete">
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-sm text-muted-foreground space-y-1">
                                    {Object.entries(section.options).slice(0, 5).map(([k, v]) => (
                                        <div key={k} className="flex justify-between">
                                            <span>{k}:</span>
                                            <span className="font-medium truncate max-w-[150px]">{String(v)}</span>
                                        </div>
                                    ))}
                                    {Object.keys(section.options).length > 5 && (
                                        <div className="text-xs italic pt-1">...and {Object.keys(section.options).length - 5} more</div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    {config.sections.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg text-muted-foreground">
                            <p>No sections defined yet.</p>
                            <Button variant="link" onClick={handleAdd}>Create your first {currentSchemaSection?.label}</Button>
                        </div>
                    )}
                </div>
            )}

            {sectionToDuplicate && currentSchemaSection && (
                <DuplicateDialog
                    open={duplicateDialogOpen}
                    onOpenChange={setDuplicateDialogOpen}
                    sourceSection={sectionToDuplicate}
                    sectionSchema={currentSchemaSection}
                    existingSections={config.sections}
                    onConfirm={(newName, updates) => {
                        duplicateConfigSection(
                            schema.filename,
                            sectionToDuplicate.id,
                            newName,
                            updates
                        );
                        setDuplicateDialogOpen(false);
                        setSectionToDuplicate(null);
                    }}
                />
            )}
            <ConfigViewerDialog open={showConfigViewer} onOpenChange={setShowConfigViewer} defaultFile={`${schema.filename}.conf`} />
        </div>
    );
}
