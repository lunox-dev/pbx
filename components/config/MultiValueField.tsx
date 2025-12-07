import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Plus, GripVertical } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MultiValueFieldProps {
    label: string;
    value: string[];
    onChange: (values: string[]) => void;
    placeholder?: string;
    description?: string;
    validation?: {
        regex?: RegExp;
        message?: string;
    };
}

export function MultiValueField({
    label,
    value = [],
    onChange,
    placeholder,
    description,
    validation,
}: MultiValueFieldProps) {
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleAdd = () => {
        if (!inputValue.trim()) return;

        // Validate if regex provided
        if (validation?.regex && !validation.regex.test(inputValue)) {
            setError(validation.message || "Invalid format");
            return;
        }

        onChange([...value, inputValue.trim()]);
        setInputValue("");
        setError(null);
    };

    const handleRemove = (index: number) => {
        onChange(value.filter((_, i) => i !== index));
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="space-y-3">
            <div>
                <Label>{label}</Label>
                {description && (
                    <p className="text-xs text-muted-foreground mt-1">{description}</p>
                )}
            </div>

            {/* Existing values */}
            {value.length > 0 && (
                <div className="space-y-2">
                    {value.map((item, index) => (
                        <Card key={index} className="p-2 flex items-center gap-2 group hover:bg-accent/50 transition-colors">
                            <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                            <span className="flex-1 text-sm font-mono">{item}</span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => handleRemove(index)}
                            >
                                <X className="h-3 w-3" />
                            </Button>
                        </Card>
                    ))}
                </div>
            )}

            {/* Add new value */}
            <div className="flex gap-2">
                <Input
                    value={inputValue}
                    onChange={(e) => {
                        setInputValue(e.target.value);
                        setError(null);
                    }}
                    onKeyPress={handleKeyPress}
                    placeholder={placeholder || "Add value..."}
                    className={error ? "border-destructive" : ""}
                />
                <Button type="button" onClick={handleAdd} size="icon" variant="outline">
                    <Plus className="h-4 w-4" />
                </Button>
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            {value.length === 0 && (
                <p className="text-xs text-muted-foreground italic">No values added yet</p>
            )}
        </div>
    );
}
