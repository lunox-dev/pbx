import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";

interface SoundPickerProps {
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function SoundPicker({ value, onChange, placeholder = "Select sound" }: SoundPickerProps) {
    const { configs } = useStore();
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customValue, setCustomValue] = useState("");

    // Get available sounds from config
    const sounds = configs['sounds']?.sections.map(s => s.options.filename) || [];

    const handleSelectChange = (val: string) => {
        if (val === "__other__") {
            setShowCustomInput(true);
            onChange(customValue);
        } else {
            setShowCustomInput(false);
            onChange(val);
        }
    };

    const handleCustomChange = (val: string) => {
        setCustomValue(val);
        onChange(val);
    };

    if (showCustomInput) {
        return (
            <div className="flex gap-2">
                <Input
                    value={customValue}
                    onChange={(e) => handleCustomChange(e.target.value)}
                    placeholder="Enter custom sound path"
                    className="flex-1"
                />
                <Select value="__other__" onValueChange={handleSelectChange}>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue>Other</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        {sounds.map(sound => (
                            <SelectItem key={sound} value={sound}>{sound}</SelectItem>
                        ))}
                        <SelectItem value="__other__">Other (custom)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        );
    }

    return (
        <Select value={value || "default"} onValueChange={handleSelectChange}>
            <SelectTrigger>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                {sounds.map(sound => (
                    <SelectItem key={sound} value={sound}>{sound}</SelectItem>
                ))}
                <SelectItem value="__other__">Other (custom)</SelectItem>
            </SelectContent>
        </Select>
    );
}
