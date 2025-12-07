"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Copy, AlertCircle } from "lucide-react";
import { SchemaSection, SchemaField } from "@/lib/schema-types";
import { ConfigSection } from "@/lib/types";
import { getUniqueFields, suggestUniqueValues, validateSectionName } from "@/lib/validation";

interface DuplicateDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    sourceSection: ConfigSection;
    sectionSchema: SchemaSection;
    existingSections: ConfigSection[];
    onConfirm: (newSectionName: string, uniqueFieldUpdates: Record<string, any>) => void;
}

export function DuplicateDialog({
    open,
    onOpenChange,
    sourceSection,
    sectionSchema,
    existingSections,
    onConfirm,
}: DuplicateDialogProps) {
    const uniqueFields = getUniqueFields(sectionSchema);
    const suggestedValues = suggestUniqueValues(sourceSection, uniqueFields);

    const { register, handleSubmit, watch, formState: { errors }, setError, clearErrors } = useForm({
        defaultValues: {
            sectionName: `${sourceSection.name}-copy`,
            ...suggestedValues,
        },
    });

    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

    const onSubmit = (data: any) => {
        clearErrors();
        setValidationErrors({});

        // Validate section name
        const sectionNameError = validateSectionName(data.sectionName, existingSections);
        if (sectionNameError) {
            setError("sectionName", { message: sectionNameError });
            return;
        }

        // Validate unique fields
        const errors: Record<string, string> = {};
        for (const field of uniqueFields) {
            const value = data[field.name];
            const conflict = existingSections.find(section =>
                section.options[field.name] === value
            );
            if (conflict) {
                errors[field.name] = `This ${field.label.toLowerCase()} is already used in section [${conflict.name}]`;
            }
        }

        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            return;
        }

        // Extract unique field updates
        const uniqueFieldUpdates: Record<string, any> = {};
        for (const field of uniqueFields) {
            uniqueFieldUpdates[field.name] = data[field.name];
        }

        onConfirm(data.sectionName, uniqueFieldUpdates);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <div className="flex items-center gap-2">
                        <Copy className="h-5 w-5" />
                        <DialogTitle>Duplicate {sectionSchema.label}</DialogTitle>
                    </div>
                    <DialogDescription>
                        Duplicating <span className="font-mono font-semibold">[{sourceSection.name}]</span>.
                        Please provide unique values for the following fields.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Section Name */}
                    <div className="space-y-2">
                        <Label htmlFor="sectionName">
                            Section Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="sectionName"
                            {...register("sectionName", { required: "Section name is required" })}
                            placeholder="Enter unique section name"
                        />
                        {errors.sectionName && (
                            <p className="text-sm text-destructive">{errors.sectionName.message}</p>
                        )}
                    </div>

                    {/* Unique Fields */}
                    {uniqueFields.length > 0 && (
                        <>
                            <Alert>
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription>
                                    The following fields must be unique. Suggested values are provided.
                                </AlertDescription>
                            </Alert>

                            {uniqueFields.map((field) => (
                                <div key={field.name} className="space-y-2">
                                    <Label htmlFor={field.name}>
                                        {field.label}
                                        {field.required && <span className="text-destructive"> *</span>}
                                    </Label>
                                    <Input
                                        id={field.name}
                                        {...register(field.name, {
                                            required: field.required ? `${field.label} is required` : false
                                        })}
                                        placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                    />
                                    {field.info && (
                                        <p className="text-xs text-muted-foreground">{field.info}</p>
                                    )}
                                    {(errors[field.name] || validationErrors[field.name]) && (
                                        <p className="text-sm text-destructive">
                                            {errors[field.name]?.message || validationErrors[field.name]}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </>
                    )}

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            <Copy className="h-4 w-4 mr-2" />
                            Duplicate
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
