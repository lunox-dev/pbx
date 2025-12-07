"use client";

import { useParams } from "next/navigation";
import { getSchema } from "@/lib/schemas";
import { SchemaEngine } from "@/components/config/SchemaEngine";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function ConfigPage() {
    const params = useParams();
    const type = params.type as string;
    const schema = getSchema(type);

    if (!schema) {
        return (
            <div className="p-8">
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        Configuration module "{type}" not found.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="p-8">
            <SchemaEngine schema={schema} />
        </div>
    );
}
