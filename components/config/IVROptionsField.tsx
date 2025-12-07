import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, ArrowRight } from "lucide-react";
import { DestinationPicker } from "./DestinationPicker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface IVROption {
    digit: string;
    destination: string;
}

interface IVROptionsFieldProps {
    value?: IVROption[];
    onChange: (value: IVROption[]) => void;
}

export function IVROptionsField({ value = [], onChange }: IVROptionsFieldProps) {
    const [options, setOptions] = useState<IVROption[]>(value.length > 0 ? value : [{ digit: "", destination: "" }]);

    const handleAdd = () => {
        const newOptions = [...options, { digit: "", destination: "" }];
        setOptions(newOptions);
        onChange(newOptions);
    };

    const handleRemove = (index: number) => {
        const newOptions = options.filter((_, i) => i !== index);
        setOptions(newOptions);
        onChange(newOptions);
    };

    const handleDigitChange = (index: number, val: string) => {
        const newOptions = [...options];
        newOptions[index].digit = val;
        setOptions(newOptions);
        onChange(newOptions);
    };

    const handleDestinationChange = (index: number, val: string) => {
        const newOptions = [...options];
        newOptions[index].destination = val;
        setOptions(newOptions);
        onChange(newOptions);
    };

    // Parse destination to get a friendly name
    const getDestinationLabel = (dest: string): string => {
        if (!dest) return "Not configured";
        const parts = dest.split(",");
        const context = parts[0] || "";
        const extension = parts[1] || "";

        if (context.includes("queue")) return `Queue: ${extension}`;
        if (context.includes("ivr")) return `IVR: ${extension}`;
        if (context.includes("announcement")) return `Announcement: ${extension}`;
        if (context.includes("group")) return `Ring Group: ${extension}`;
        if (context.includes("time")) return `Time Condition: ${extension}`;
        if (context.includes("blackhole")) return "Hangup";
        if (context.includes("voicemail")) return `Voicemail: ${extension}`;
        if (context.includes("local")) return `Extension: ${extension}`;

        return `${context}: ${extension}`;
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Configuration Panel */}
                <div className="space-y-4">
                    <Label className="text-base font-semibold">Menu Options Configuration</Label>
                    <div className="space-y-4">
                        {options.map((option, index) => (
                            <div key={index} className="border rounded-lg p-4 space-y-3 bg-muted/30">
                                <div className="flex items-center justify-between">
                                    <Label className="text-sm font-medium">Option {index + 1}</Label>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => handleRemove(index)}
                                        disabled={options.length === 1}
                                    >
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>

                                <div className="space-y-3">
                                    <div>
                                        <Label className="text-xs text-muted-foreground">Digit to Press</Label>
                                        <Input
                                            value={option.digit}
                                            onChange={(e) => handleDigitChange(index, e.target.value)}
                                            placeholder="1"
                                            maxLength={1}
                                            className="h-9 mt-1"
                                        />
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Single digit (0-9, *, #)
                                        </p>
                                    </div>

                                    <div>
                                        <DestinationPicker
                                            value={option.destination}
                                            onChange={(val) => handleDestinationChange(index, val)}
                                            label="Destination"
                                            description="Where to route the call when this digit is pressed"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button type="button" variant="outline" size="sm" onClick={handleAdd} className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Menu Option
                    </Button>
                </div>

                {/* Visual Flow Diagram */}
                <div className="space-y-4">
                    <Label className="text-base font-semibold">Call Flow Preview</Label>
                    <Card className="border-2 border-primary/20">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                                IVR Menu Flow
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {/* IVR Entry Point */}
                            <div className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-24 text-center">
                                    <div className="bg-primary text-primary-foreground px-3 py-2 rounded-lg font-semibold text-sm">
                                        IVR Start
                                    </div>
                                </div>
                                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                <div className="text-xs text-muted-foreground">
                                    Caller hears menu
                                </div>
                            </div>

                            <div className="border-t pt-3 space-y-2">
                                {options.filter(opt => opt.digit).length > 0 ? (
                                    options
                                        .filter(opt => opt.digit)
                                        .map((option, index) => (
                                            <div key={index} className="flex items-center gap-3 p-2 rounded bg-muted/50">
                                                <div className="flex-shrink-0 w-12 text-center">
                                                    <div className="bg-secondary text-secondary-foreground px-2 py-1 rounded font-bold text-sm">
                                                        {option.digit}
                                                    </div>
                                                </div>
                                                <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                                <div className="flex-1 min-w-0">
                                                    <div className={`px-3 py-1.5 rounded text-xs font-medium truncate ${option.destination
                                                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                                            : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                                                        }`}>
                                                        {getDestinationLabel(option.destination)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                ) : (
                                    <div className="text-center py-6 text-sm text-muted-foreground">
                                        No menu options configured yet
                                    </div>
                                )}
                            </div>

                            {/* Summary */}
                            <div className="border-t pt-3 mt-3">
                                <div className="text-xs text-muted-foreground space-y-1">
                                    <div className="flex justify-between">
                                        <span>Total Options:</span>
                                        <span className="font-semibold">{options.filter(opt => opt.digit).length}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Configured:</span>
                                        <span className="font-semibold">{options.filter(opt => opt.digit && opt.destination).length}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Missing Destinations:</span>
                                        <span className="font-semibold text-amber-600">
                                            {options.filter(opt => opt.digit && !opt.destination).length}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Legend */}
                    <Card className="bg-muted/50">
                        <CardContent className="pt-4 space-y-2">
                            <div className="text-xs font-semibold mb-2">Legend:</div>
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded bg-green-500" />
                                    <span>Configured</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded bg-amber-500" />
                                    <span>Incomplete</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
