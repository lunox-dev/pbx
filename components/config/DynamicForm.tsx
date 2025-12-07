import { useForm } from "react-hook-form";
import { SchemaSection, SchemaField } from "@/lib/schema-types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info, Search } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { ConfigFieldGroup } from "./ConfigFieldGroup";
import { MultiValueField } from "./MultiValueField";
import { ConfigPreview } from "./ConfigPreview";

interface DynamicFormProps {
    schemaFilename: string;
    sectionSchema: SchemaSection;
    initialData?: any;
    onSubmit: (data: any) => void;
    onCancel: () => void;
}

export function DynamicForm({ sectionSchema, initialData, onSubmit, onCancel, schemaFilename }: DynamicFormProps) {
    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
        defaultValues: initialData || {},
    });
    const [searchQuery, setSearchQuery] = useState("");
    const [showPreview, setShowPreview] = useState(false);

    useEffect(() => {
        if (initialData) {
            reset(initialData);
        } else {
            reset({});
        }
    }, [initialData, reset]);

    // Watch all form values for conditional rendering
    const formValues = watch();

    // Check if a field should be visible based on dependencies
    const isFieldVisible = (field: SchemaField): boolean => {
        if (!field.dependsOn) return true;

        const dependentValue = formValues[field.dependsOn.field];
        const operator = field.dependsOn.operator || 'equals';

        switch (operator) {
            case 'equals':
                return dependentValue === field.dependsOn.value;
            case 'notEquals':
                return dependentValue !== field.dependsOn.value;
            case 'contains':
                return String(dependentValue).includes(String(field.dependsOn.value));
            case 'greaterThan':
                return Number(dependentValue) > Number(field.dependsOn.value);
            case 'lessThan':
                return Number(dependentValue) < Number(field.dependsOn.value);
            default:
                return true;
        }
    };

    // Filter fields based on search query
    const filteredFields = useMemo(() => {
        if (!searchQuery) return sectionSchema.fields;

        const query = searchQuery.toLowerCase();
        return sectionSchema.fields.filter(field =>
            field.label.toLowerCase().includes(query) ||
            field.name.toLowerCase().includes(query) ||
            field.description?.toLowerCase().includes(query)
        );
    }, [searchQuery, sectionSchema.fields]);

    const renderLabel = (field: SchemaField) => (
        <div className="flex items-center gap-2">
            <Label htmlFor={field.name} className={field.required ? "text-destructive" : ""}>
                {field.label} {field.required && "*"}
                {field.deprecated && <span className="text-xs text-muted-foreground ml-1">(deprecated)</span>}
            </Label>
            {field.info && (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-sm">
                            <p>{field.info}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            )}
        </div>
    );

    const renderField = (field: SchemaField) => {
        // Check visibility
        if (!isFieldVisible(field)) return null;

        const commonProps = {
            id: field.name,
            placeholder: field.example || field.placeholder,
        };

        const validationRules = {
            required: field.required ? "This field is required" : false,
            min: field.validation?.min ? { value: field.validation.min, message: `Minimum value is ${field.validation.min}` } : undefined,
            max: field.validation?.max ? { value: field.validation.max, message: `Maximum value is ${field.validation.max}` } : undefined,
            pattern: field.validation?.regex ? { value: new RegExp(field.validation.regex), message: field.validation.message || "Invalid format" } : undefined,
        };

        // Handle multi-value fields
        if (field.multiValue) {
            // Transform validation for MultiValueField if needed
            const mvValidation = field.validation ? {
                ...field.validation,
                regex: field.validation.regex ? new RegExp(field.validation.regex) : undefined
            } : undefined;

            return (
                <div key={field.name} className="space-y-2">
                    <MultiValueField
                        label={field.label}
                        value={watch(field.name) || []}
                        onChange={(val: any) => setValue(field.name, val)}
                        placeholder={field.placeholder}
                        description={field.description}
                        validation={mvValidation}
                    />
                </div>
            );
        }

        // Handle custom components
        if (field.component === 'sound-picker') {
            const SoundPicker = require('./SoundPicker').SoundPicker;
            return (
                <div key={field.name} className="space-y-2">
                    {renderLabel(field)}
                    <SoundPicker
                        value={watch(field.name)}
                        onChange={(val) => setValue(field.name, val)}
                        placeholder={field.placeholder || "Select sound"}
                    />
                    {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                </div>
            );
        }

        if (field.component === 'ivr-options') {
            const IVROptionsField = require('./IVROptionsField').IVROptionsField;
            return (
                <div key={field.name} className="space-y-2">
                    <IVROptionsField
                        value={watch(field.name)}
                        onChange={(val) => setValue(field.name, val)}
                    />
                    {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                </div>
            );
        }

        // Auto-detect destination fields and use destination picker
        // Any field with 'destination' in the name OR explicitly marked with component='destination-picker'
        const isDestinationField = field.component === 'destination-picker' ||
            field.name.toLowerCase().includes('destination');

        if (isDestinationField && field.type === 'string') {
            const DestinationPicker = require('./DestinationPicker').DestinationPicker;
            return (
                <div key={field.name} className="space-y-2">
                    <DestinationPicker
                        value={watch(field.name)}
                        onChange={(val) => setValue(field.name, val)}
                        label={field.label}
                        description={field.info}
                    />
                </div>
            );
        }

        if (field.component === 'time-group-picker') {
            const TimeGroupPicker = require('./TimeGroupPicker').TimeGroupPicker;
            return (
                <div key={field.name} className="space-y-2">
                    <TimeGroupPicker
                        value={watch(field.name)}
                        onChange={(val: any) => setValue(field.name, val)}
                        label={field.label}
                        description={field.info}
                    />
                </div>
            );
        }

        if (field.component === 'endpoint-picker') {
            const EndpointPicker = require('./EndpointPicker').EndpointPicker;
            return (
                <div key={field.name} className="space-y-2">
                    <EndpointPicker
                        value={watch(field.name)}
                        onChange={(val: any) => setValue(field.name, val)}
                        label={field.label}
                        description={field.info}
                    />
                </div>
            );
        }

        switch (field.type) {
            case 'select':
                return (
                    <div key={field.name} className="space-y-2">
                        {renderLabel(field)}
                        <Select
                            onValueChange={(val) => setValue(field.name, val)}
                            defaultValue={initialData?.[field.name] || field.defaultValue}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder={field.placeholder || "Select option"} />
                            </SelectTrigger>
                            <SelectContent>
                                {field.options?.map((opt: any) => {
                                    const label = typeof opt === 'string' ? opt : opt.label;
                                    const value = typeof opt === 'string' ? opt : opt.value;
                                    return (
                                        <SelectItem key={value} value={value}>
                                            {label}
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                        {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                        {errors[field.name] && <p className="text-xs text-destructive">{errors[field.name]?.message as string}</p>}
                    </div>
                );
            case 'boolean':
                return (
                    <div key={field.name} className="flex items-center justify-between space-y-2 rounded-lg border p-3 shadow-sm">
                        <div className="space-y-0.5">
                            {renderLabel(field)}
                            {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                        </div>
                        <Switch
                            checked={watch(field.name)}
                            onCheckedChange={(val) => setValue(field.name, val)}
                        />
                    </div>
                );
            case 'number':
                const { pattern, ...numberValidation } = validationRules;
                return (
                    <div key={field.name} className="space-y-2">
                        {renderLabel(field)}
                        <Input
                            type="number"
                            {...register(field.name, { valueAsNumber: true, ...numberValidation })}
                            {...commonProps}
                        />
                        {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                        {errors[field.name] && <p className="text-xs text-destructive">{errors[field.name]?.message as string}</p>}
                    </div>
                );
            default:
                return (
                    <div key={field.name} className="space-y-2">
                        {renderLabel(field)}
                        <Input
                            {...register(field.name, validationRules)}
                            {...commonProps}
                        />
                        {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                        {errors[field.name] && <p className="text-xs text-destructive">{errors[field.name]?.message as string}</p>}
                    </div>
                );
        }
    };

    // Group fields if groups are defined
    const renderFields = () => {
        if (sectionSchema.groups && sectionSchema.groups.length > 0) {
            return sectionSchema.groups.map(group => {
                const groupFields = filteredFields.filter(f => f.group === group.name);
                if (groupFields.length === 0) return null;

                return (
                    <ConfigFieldGroup
                        key={group.name}
                        label={group.label}
                        description={group.description}
                        defaultCollapsed={group.collapsed}
                    >
                        <div className="grid gap-4 md:grid-cols-2">
                            {groupFields.map(renderField)}
                        </div>
                    </ConfigFieldGroup>
                );
            });
        }

        // No groups, render all fields
        return (
            <div className="grid gap-4 md:grid-cols-2">
                {filteredFields.map(renderField)}
            </div>
        );
    };

    return (
        <div className={`grid gap-6 ${showPreview ? 'lg:grid-cols-2' : ''}`}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-6 border rounded-lg bg-card shadow-sm h-fit">
                {/* Section Name & Preview Toggle */}
                <div className="flex items-start justify-between border-b pb-4">
                    <div className="space-y-2 flex-1 mr-4">
                        <Label htmlFor="_sectionName" className="text-base font-semibold">Section Name *</Label>
                        <Input
                            id="_sectionName"
                            {...register("_sectionName", { required: "Section name is required" })}
                            placeholder="e.g., in-calls"
                            className="font-mono"
                        />
                        <p className="text-xs text-muted-foreground">Unique identifier for this section.</p>
                        {errors._sectionName && <p className="text-xs text-destructive">{errors._sectionName?.message as string}</p>}
                    </div>
                    <div className="flex items-center space-x-2 pt-8">
                        <Switch id="show-preview" checked={showPreview} onCheckedChange={setShowPreview} />
                        <Label htmlFor="show-preview" className="whitespace-nowrap">Live Config</Label>
                    </div>
                </div>

                {/* Search */}
                {sectionSchema.fields.length > 10 && (
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search fields..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                )}

                {/* Fields */}
                <div className="space-y-6">
                    {renderFields()}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-4 border-t">
                    <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
                    <Button type="submit">Save Section</Button>
                </div>
            </form>

            {showPreview && (
                <div className="lg:sticky lg:top-6 h-fit max-h-[calc(100vh-100px)] overflow-hidden flex flex-col">
                    <ConfigPreview
                        schemaFilename={schemaFilename}
                        sectionType={sectionSchema.type}
                        data={formValues}
                    />
                </div>
            )}
        </div>
    );
}
