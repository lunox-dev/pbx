"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Calendar, Plus, Trash2 } from "lucide-react";

interface TimeRule {
    id: string;
    startTime: string;
    endTime: string;
    allDay: boolean;
    selectedDays: string[];
    dayOfMonthStart: string;
    dayOfMonthEnd: string;
    allDaysOfMonth: boolean;
    selectedMonths: string[];
}

interface TimeGroupPickerProps {
    value?: string;
    onChange: (value: string) => void;
    label?: string;
    description?: string;
}

const daysOfWeek = [
    { value: "mon", label: "Mon" },
    { value: "tue", label: "Tue" },
    { value: "wed", label: "Wed" },
    { value: "thu", label: "Thu" },
    { value: "fri", label: "Fri" },
    { value: "sat", label: "Sat" },
    { value: "sun", label: "Sun" },
];

const months = [
    { value: "jan", label: "Jan" },
    { value: "feb", label: "Feb" },
    { value: "mar", label: "Mar" },
    { value: "apr", label: "Apr" },
    { value: "may", label: "May" },
    { value: "jun", label: "Jun" },
    { value: "jul", label: "Jul" },
    { value: "aug", label: "Aug" },
    { value: "sep", label: "Sep" },
    { value: "oct", label: "Oct" },
    { value: "nov", label: "Nov" },
    { value: "dec", label: "Dec" },
];

export function TimeGroupPicker({
    value = "",
    onChange,
    label,
    description,
}: TimeGroupPickerProps) {
    const [timeRules, setTimeRules] = useState<TimeRule[]>([
        {
            id: "1",
            startTime: "09:00",
            endTime: "17:00",
            allDay: false,
            selectedDays: ["mon", "tue", "wed", "thu", "fri"],
            dayOfMonthStart: "1",
            dayOfMonthEnd: "31",
            allDaysOfMonth: true,
            selectedMonths: [],
        },
    ]);

    function formatDays(days: string[]): string {
        if (days.length === 0) return "*";
        if (days.length === 7) return "*";

        const indices = days.map(d => daysOfWeek.findIndex(day => day.value === d)).sort((a, b) => a - b);
        const isContinuous = indices.every((val, i, arr) => i === 0 || val === arr[i - 1] + 1);

        if (isContinuous && indices.length > 1) {
            return `${daysOfWeek[indices[0]].value}-${daysOfWeek[indices[indices.length - 1]].value}`;
        }

        return days.join(",");
    }

    function formatTimeRule(rule: TimeRule): string {
        const hours = rule.allDay ? "*" : `${rule.startTime}-${rule.endTime}`;
        const days = rule.selectedDays.length === 0 ? "*" : formatDays(rule.selectedDays);
        const dayOfMonth = rule.allDaysOfMonth ? "*" : `${rule.dayOfMonthStart}-${rule.dayOfMonthEnd}`;
        const month = rule.selectedMonths.length === 0 ? "*" : rule.selectedMonths.join(",");

        return `${hours},${days},${dayOfMonth},${month}`;
    }

    useEffect(() => {
        const formatted = timeRules.map(formatTimeRule).join("|");
        onChange(formatted);
    }, [timeRules]);

    const addTimeRule = () => {
        setTimeRules([
            ...timeRules,
            {
                id: Date.now().toString(),
                startTime: "09:00",
                endTime: "17:00",
                allDay: false,
                selectedDays: [],
                dayOfMonthStart: "1",
                dayOfMonthEnd: "31",
                allDaysOfMonth: true,
                selectedMonths: [],
            },
        ]);
    };

    const removeTimeRule = (id: string) => {
        if (timeRules.length > 1) {
            setTimeRules(timeRules.filter(rule => rule.id !== id));
        }
    };

    const updateRule = (id: string, updates: Partial<TimeRule>) => {
        setTimeRules(timeRules.map(rule =>
            rule.id === id ? { ...rule, ...updates } : rule
        ));
    };

    const toggleDay = (ruleId: string, day: string) => {
        const rule = timeRules.find(r => r.id === ruleId);
        if (!rule) return;

        const newDays = rule.selectedDays.includes(day)
            ? rule.selectedDays.filter(d => d !== day)
            : [...rule.selectedDays, day];

        updateRule(ruleId, { selectedDays: newDays });
    };

    const toggleMonth = (ruleId: string, month: string) => {
        const rule = timeRules.find(r => r.id === ruleId);
        if (!rule) return;

        const newMonths = rule.selectedMonths.includes(month)
            ? rule.selectedMonths.filter(m => m !== month)
            : [...rule.selectedMonths, month];

        updateRule(ruleId, { selectedMonths: newMonths });
    };

    const selectWeekdays = (ruleId: string) => {
        updateRule(ruleId, { selectedDays: ["mon", "tue", "wed", "thu", "fri"] });
    };

    const selectWeekend = (ruleId: string) => {
        updateRule(ruleId, { selectedDays: ["sat", "sun"] });
    };

    const selectAllDays = (ruleId: string) => {
        updateRule(ruleId, { selectedDays: [] });
    };

    const selectAllMonths = (ruleId: string) => {
        updateRule(ruleId, { selectedMonths: [] });
    };

    return (
        <div className="space-y-4">
            {label && (
                <Label className="text-sm font-medium">{label}</Label>
            )}
            {description && (
                <p className="text-xs text-muted-foreground">{description}</p>
            )}

            <div className="space-y-4">
                {timeRules.map((rule, index) => (
                    <Card key={rule.id} className="border-2">
                        <CardContent className="pt-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Time Rule {index + 1}</h4>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeTimeRule(rule.id)}
                                    disabled={timeRules.length === 1}
                                >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>

                            {/* Time Range */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-primary" />
                                    <Label className="text-sm font-semibold">Time Range</Label>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`all-day-${rule.id}`}
                                        checked={rule.allDay}
                                        onChange={(e) => updateRule(rule.id, { allDay: e.target.checked })}
                                        className="rounded"
                                    />
                                    <Label htmlFor={`all-day-${rule.id}`} className="text-sm cursor-pointer">All Day</Label>
                                </div>

                                {!rule.allDay && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label className="text-xs text-muted-foreground">Start Time</Label>
                                            <Input
                                                type="time"
                                                value={rule.startTime}
                                                onChange={(e) => updateRule(rule.id, { startTime: e.target.value })}
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs text-muted-foreground">End Time</Label>
                                            <Input
                                                type="time"
                                                value={rule.endTime}
                                                onChange={(e) => updateRule(rule.id, { endTime: e.target.value })}
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Days of Week */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    <Label className="text-sm font-semibold">Days of Week</Label>
                                </div>

                                <div className="flex gap-2 flex-wrap">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => selectWeekdays(rule.id)}
                                    >
                                        Weekdays
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => selectWeekend(rule.id)}
                                    >
                                        Weekend
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => selectAllDays(rule.id)}
                                    >
                                        All Days
                                    </Button>
                                </div>

                                <div className="grid grid-cols-7 gap-2">
                                    {daysOfWeek.map((day) => (
                                        <Button
                                            key={day.value}
                                            type="button"
                                            variant={rule.selectedDays.includes(day.value) || rule.selectedDays.length === 0 ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => toggleDay(rule.id, day.value)}
                                            className="w-full"
                                        >
                                            {day.label}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            {/* Day of Month */}
                            <div className="space-y-3">
                                <Label className="text-sm font-semibold">Day of Month</Label>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`all-days-month-${rule.id}`}
                                        checked={rule.allDaysOfMonth}
                                        onChange={(e) => updateRule(rule.id, { allDaysOfMonth: e.target.checked })}
                                        className="rounded"
                                    />
                                    <Label htmlFor={`all-days-month-${rule.id}`} className="text-sm cursor-pointer">All Days</Label>
                                </div>

                                {!rule.allDaysOfMonth && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <Label className="text-xs text-muted-foreground">From Day</Label>
                                            <Input
                                                type="number"
                                                min="1"
                                                max="31"
                                                value={rule.dayOfMonthStart}
                                                onChange={(e) => updateRule(rule.id, { dayOfMonthStart: e.target.value })}
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-xs text-muted-foreground">To Day</Label>
                                            <Input
                                                type="number"
                                                min="1"
                                                max="31"
                                                value={rule.dayOfMonthEnd}
                                                onChange={(e) => updateRule(rule.id, { dayOfMonthEnd: e.target.value })}
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Months */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <Label className="text-sm font-semibold">Months</Label>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => selectAllMonths(rule.id)}
                                    >
                                        All Months
                                    </Button>
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                    {months.map((month) => (
                                        <Button
                                            key={month.value}
                                            type="button"
                                            variant={rule.selectedMonths.includes(month.value) || rule.selectedMonths.length === 0 ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => toggleMonth(rule.id, month.value)}
                                            className="w-full"
                                        >
                                            {month.label}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            {/* Preview for this rule */}
                            <div className="text-xs font-mono bg-muted p-2 rounded">
                                <span className="text-muted-foreground">Rule: </span>
                                <span className="font-semibold">{formatTimeRule(rule)}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Button
                type="button"
                variant="outline"
                onClick={addTimeRule}
                className="w-full"
            >
                <Plus className="h-4 w-4 mr-2" />
                Add Time Rule
            </Button>

            {/* Final Preview */}
            <div className="text-xs font-mono bg-primary/10 p-3 rounded border-2 border-primary/20">
                <span className="text-muted-foreground font-semibold">Final Output: </span>
                <div className="mt-1 break-all">{value || <span className="text-muted-foreground italic">No rules configured</span>}</div>
            </div>

            <div className="text-xs text-muted-foreground">
                <strong>Examples:</strong>
                <ul className="list-disc list-inside mt-1 space-y-1">
                    <li><code>9:00-17:00,mon-fri,*,*</code> - Weekdays 9am-5pm</li>
                    <li><code>9:00-17:00,mon-fri,*,*|10:00-14:00,sat-sun,*,*</code> - Weekdays 9-5, Weekends 10-2</li>
                    <li><code>*,*,1-7,jan</code> - First week of January</li>
                </ul>
            </div>
        </div>
    );
}
