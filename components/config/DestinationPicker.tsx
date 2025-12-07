"use client";

import { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Info } from "lucide-react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";

interface DestinationPickerProps {
    value?: string;
    onChange: (value: string) => void;
    label?: string;
    description?: string;
}

// Destination type definitions with their behavior
const destinationTypes = [
    {
        value: "ext-queues",
        label: "Queue",
        configType: "queues",
        requiresExtension: false, // Will use dropdown
        contextPrefix: "ext-queues",
        defaultPriority: "1"
    },
    {
        value: "ivr",
        label: "IVR Menu",
        configType: "ivr",
        requiresExtension: false,
        contextPrefix: "ivr-",
        defaultPriority: "1"
    },
    {
        value: "app-announcement",
        label: "Announcement",
        configType: "announcements",
        requiresExtension: false,
        contextPrefix: "app-announcement",
        defaultPriority: "1"
    },
    {
        value: "ext-group",
        label: "Ring Group",
        configType: "ringgroups",
        requiresExtension: false,
        contextPrefix: "ext-group",
        defaultPriority: "1"
    },
    {
        value: "timeconditions",
        label: "Time Condition",
        configType: "timeconditions",
        requiresExtension: false,
        contextPrefix: "timeconditions",
        defaultPriority: "1"
    },
    {
        value: "ext-local",
        label: "Extension",
        configType: null,
        requiresExtension: true, // Manual input
        contextPrefix: "ext-local",
        defaultPriority: "1"
    },
    {
        value: "app-blackhole",
        label: "Hangup",
        configType: null,
        requiresExtension: false, // No extension needed
        contextPrefix: "app-blackhole",
        defaultPriority: "1",
        fixedExtension: "hangup" // Auto-filled
    },
    {
        value: "ext-meetme",
        label: "Conference",
        configType: null,
        requiresExtension: true,
        contextPrefix: "ext-meetme",
        defaultPriority: "1"
    },
    {
        value: "from-did-direct",
        label: "Direct DID",
        configType: null,
        requiresExtension: true,
        contextPrefix: "from-did-direct",
        defaultPriority: "1"
    },
    {
        value: "ext-local-confirm",
        label: "Extension (with confirmation)",
        configType: null,
        requiresExtension: true,
        contextPrefix: "ext-local-confirm",
        defaultPriority: "1"
    },
    {
        value: "app-voicemail",
        label: "Voicemail",
        configType: null,
        requiresExtension: true,
        contextPrefix: "app-voicemail",
        defaultPriority: "1"
    },
    {
        value: "custom",
        label: "Custom",
        configType: null,
        requiresExtension: true,
        contextPrefix: "",
        defaultPriority: "1",
        allowCustomContext: true
    },
];

export function DestinationPicker({
    value = "",
    onChange,
    label,
    description,
}: DestinationPickerProps) {
    const { configs } = useStore();

    // Parse existing value
    const parseValue = (val: string) => {
        if (!val) return { context: "", extension: "", priority: "1" };
        const parts = val.split(",");
        return {
            context: parts[0] || "",
            extension: parts[1] || "",
            priority: parts[2] || "1"
        };
    };

    const parsed = parseValue(value);

    // Determine destination type from context
    const getDestinationType = (context: string) => {
        if (!context) return destinationTypes[0].value;
        const found = destinationTypes.find(dt =>
            context.startsWith(dt.contextPrefix) || context === dt.value
        );
        return found?.value || "custom";
    };

    const [destType, setDestType] = useState(getDestinationType(parsed.context));
    const [selectedItem, setSelectedItem] = useState(parsed.extension);
    const [manualExtension, setManualExtension] = useState(parsed.extension);
    const [customContext, setCustomContext] = useState(parsed.context);
    const [priority, setPriority] = useState(parsed.priority);

    const currentDestType = destinationTypes.find(dt => dt.value === destType);

    // Get configured items for the selected destination type
    const configuredItems = useMemo(() => {
        if (!currentDestType || !currentDestType.configType) return [];

        const config = configs[currentDestType.configType];
        if (!config || !config.sections) return [];

        return config.sections.map(section => ({
            value: section.name,
            label: `${section.name}${section.options.description ? ` - ${section.options.description}` : ''}`,
        }));
    }, [destType, configs, currentDestType]);

    // Update parent when values change
    useEffect(() => {
        if (!currentDestType) return;

        let context = currentDestType.allowCustomContext ? customContext : currentDestType.contextPrefix;
        let extension = "";

        if (currentDestType.fixedExtension) {
            // Fixed extension (like hangup)
            extension = currentDestType.fixedExtension;
        } else if (currentDestType.configType && configuredItems.length > 0) {
            // Dropdown selection
            extension = selectedItem;
        } else if (currentDestType.requiresExtension) {
            // Manual input
            extension = manualExtension;
        }

        if (extension) {
            onChange(`${context},${extension},${priority}`);
        } else {
            onChange("");
        }
    }, [destType, selectedItem, manualExtension, customContext, priority, currentDestType, configuredItems.length]);

    const handleDestTypeChange = (newType: string) => {
        setDestType(newType);
        const newDestType = destinationTypes.find(dt => dt.value === newType);
        if (newDestType) {
            setPriority(newDestType.defaultPriority);
            setSelectedItem("");
            setManualExtension("");
            if (!newDestType.allowCustomContext) {
                setCustomContext(newDestType.contextPrefix);
            }
        }
    };

    return (
        <div className="space-y-3">
            {label && (
                <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium">{label}</Label>
                    {description && (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-4 w-4 p-0">
                                    <Info className="h-3 w-3 text-muted-foreground" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <p className="text-sm text-muted-foreground">{description}</p>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            )}

            <div className="space-y-3">
                {/* Destination Type Selector */}
                <div>
                    <Label className="text-xs text-muted-foreground">Destination Type</Label>
                    <Select value={destType} onValueChange={handleDestTypeChange}>
                        <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            {destinationTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Conditional Fields Based on Destination Type */}
                {currentDestType?.allowCustomContext && (
                    <div>
                        <Label className="text-xs text-muted-foreground">Context</Label>
                        <Input
                            value={customContext}
                            onChange={(e) => setCustomContext(e.target.value)}
                            placeholder="from-internal"
                            className="mt-1"
                        />
                    </div>
                )}

                {/* Dropdown for configured items */}
                {currentDestType?.configType && configuredItems.length > 0 && (
                    <div>
                        <Label className="text-xs text-muted-foreground">
                            Select {currentDestType.label}
                        </Label>
                        <Select value={selectedItem} onValueChange={setSelectedItem}>
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder={`Select ${currentDestType.label}...`} />
                            </SelectTrigger>
                            <SelectContent>
                                {configuredItems.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground mt-1">
                            {configuredItems.length} configured {currentDestType.label.toLowerCase()}(s) available
                        </p>
                    </div>
                )}

                {/* Manual extension input */}
                {currentDestType?.requiresExtension && !currentDestType.configType && (
                    <div>
                        <Label className="text-xs text-muted-foreground">
                            {currentDestType.value === "ext-local" ? "Extension Number" : "Target"}
                        </Label>
                        <Input
                            value={manualExtension}
                            onChange={(e) => setManualExtension(e.target.value)}
                            placeholder={currentDestType.value === "ext-local" ? "7000" : "Enter target"}
                            className="mt-1"
                        />
                    </div>
                )}

                {/* Show info for fixed destinations */}
                {currentDestType?.fixedExtension && (
                    <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
                        ℹ️ This destination type doesn't require additional configuration
                    </div>
                )}

                {/* Priority (only show for custom or advanced users) */}
                {(currentDestType?.allowCustomContext || destType === "custom") && (
                    <div>
                        <Label className="text-xs text-muted-foreground">Priority</Label>
                        <Input
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            placeholder="1"
                            className="mt-1"
                        />
                    </div>
                )}
            </div>

            {/* Preview */}
            <div className="text-xs font-mono bg-muted p-2 rounded">
                <span className="text-muted-foreground">Preview: </span>
                {value || <span className="text-muted-foreground italic">No destination set</span>}
            </div>
        </div>
    );
}
