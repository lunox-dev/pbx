"use client";

import { useMemo } from "react";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { Info } from "lucide-react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

interface EndpointPickerProps {
    value?: string;
    onChange: (value: string) => void;
    label?: string;
    description?: string;
}

export function EndpointPicker({
    value = "",
    onChange,
    label,
    description,
}: EndpointPickerProps) {
    const { configs } = useStore();

    // Get all PJSIP endpoints
    const endpoints = useMemo(() => {
        const pjsipConfig = configs.pjsip;
        if (!pjsipConfig || !pjsipConfig.sections) return [];

        return pjsipConfig.sections
            .filter(section => section.type === "endpoint")
            .map(section => ({
                value: section.name,
                label: `${section.name}${section.options.description ? ` - ${section.options.description}` : ''}`,
            }));
    }, [configs.pjsip]);

    return (
        <div className="space-y-2">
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

            <Select value={value} onValueChange={onChange}>
                <SelectTrigger>
                    <SelectValue placeholder="Select PJSIP endpoint..." />
                </SelectTrigger>
                <SelectContent>
                    {endpoints.length > 0 ? (
                        endpoints.map((endpoint) => (
                            <SelectItem key={endpoint.value} value={endpoint.value}>
                                {endpoint.label}
                            </SelectItem>
                        ))
                    ) : (
                        <div className="p-2 text-sm text-muted-foreground text-center">
                            No PJSIP endpoints configured yet
                        </div>
                    )}
                </SelectContent>
            </Select>

            {endpoints.length > 0 && (
                <p className="text-xs text-muted-foreground">
                    {endpoints.length} endpoint(s) available
                </p>
            )}

            {endpoints.length === 0 && (
                <p className="text-xs text-amber-600">
                    ⚠️ Configure PJSIP endpoints first at /config/pjsip
                </p>
            )}
        </div>
    );
}
