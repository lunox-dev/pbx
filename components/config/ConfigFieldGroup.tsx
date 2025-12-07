import { ReactNode } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConfigFieldGroupProps {
    label: string;
    description?: string;
    children: ReactNode;
    defaultCollapsed?: boolean;
    icon?: ReactNode;
}

export function ConfigFieldGroup({
    label,
    description,
    children,
    defaultCollapsed = false,
    icon,
}: ConfigFieldGroupProps) {
    return (
        <Collapsible defaultOpen={!defaultCollapsed} className="space-y-2">
            <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group">
                <div className="flex items-center gap-3">
                    {icon && <div className="text-muted-foreground">{icon}</div>}
                    <div className="text-left">
                        <h3 className="font-semibold text-sm">{label}</h3>
                        {description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
                        )}
                    </div>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-2 px-1">
                {children}
            </CollapsibleContent>
        </Collapsible>
    );
}
