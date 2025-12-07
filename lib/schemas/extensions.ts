import { ConfigModuleSchema } from "@/lib/schema-types";

export const extensionsSchema: ConfigModuleSchema = {
    filename: "extensions",
    title: "Extensions",
    description: "Manage extension numbers and link them to PJSIP endpoints",
    icon: "phone",
    sections: [
        {
            type: "extension",
            label: "Extension",
            description: "Extension number configuration with PJSIP endpoint linking",
            icon: "phone-forwarded",
            groups: [
                { name: "basic", label: "Basic Settings", description: "Extension number and display name" },
                { name: "endpoint", label: "Endpoint Linking", description: "Link to PJSIP endpoint" },
                { name: "features", label: "Features", description: "Call forwarding and voicemail" },
                { name: "advanced", label: "Advanced", description: "Additional settings", collapsed: true },
            ],
            fields: [
                // Basic Settings
                {
                    name: "extension",
                    label: "Extension Number",
                    type: "string",
                    group: "basic",
                    unique: true,
                    required: true,
                    placeholder: "7000",
                    info: "Extension number (typically 3-5 digits)",
                    description: "The number users dial to reach this extension",
                    validation: { pattern: "^[0-9*#]+$", message: "Only numbers, *, and # allowed" }
                },
                {
                    name: "display_name",
                    label: "Display Name",
                    type: "string",
                    group: "basic",
                    required: true,
                    placeholder: "John Doe",
                    info: "Name shown on caller ID",
                    description: "Caller ID name for this extension"
                },
                {
                    name: "description",
                    label: "Description",
                    type: "string",
                    group: "basic",
                    placeholder: "Sales Department",
                    info: "Internal description for this extension"
                },

                // Endpoint Linking
                {
                    name: "pjsip_endpoint",
                    label: "PJSIP Endpoint",
                    type: "string",
                    group: "endpoint",
                    required: true,
                    component: "endpoint-picker",
                    info: "Select the PJSIP endpoint to link to this extension",
                    description: "The PJSIP endpoint that will be associated with this extension number"
                },
                {
                    name: "device_type",
                    label: "Device Type",
                    type: "select",
                    group: "endpoint",
                    defaultValue: "pjsip",
                    options: [
                        { label: "PJSIP", value: "pjsip" },
                        { label: "SIP (Legacy)", value: "sip" },
                        { label: "IAX2", value: "iax2" },
                    ],
                    info: "Channel technology for this endpoint"
                },

                // Features
                {
                    name: "voicemail",
                    label: "Voicemail Box",
                    type: "string",
                    group: "features",
                    placeholder: "7000",
                    info: "Voicemail box number (leave empty to disable)",
                    description: "If set, calls will go to voicemail when not answered"
                },
                {
                    name: "voicemail_enabled",
                    label: "Enable Voicemail",
                    type: "boolean",
                    group: "features",
                    defaultValue: true,
                    info: "Enable voicemail for this extension"
                },
                {
                    name: "call_forward_enabled",
                    label: "Call Forward Enabled",
                    type: "boolean",
                    group: "features",
                    defaultValue: false,
                    info: "Enable call forwarding"
                },
                {
                    name: "call_forward_destination",
                    label: "Call Forward Destination",
                    type: "string",
                    group: "features",
                    component: "destination-picker",
                    dependsOn: { field: "call_forward_enabled", operator: "equals", value: true },
                    info: "Where to forward calls when call forwarding is enabled"
                },
                {
                    name: "call_forward_busy",
                    label: "Forward on Busy",
                    type: "string",
                    group: "features",
                    component: "destination-picker",
                    info: "Where to forward calls when extension is busy"
                },
                {
                    name: "call_forward_unavailable",
                    label: "Forward on Unavailable",
                    type: "string",
                    group: "features",
                    component: "destination-picker",
                    info: "Where to forward calls when extension doesn't answer"
                },

                // Advanced
                {
                    name: "context",
                    label: "Dialplan Context",
                    type: "string",
                    group: "advanced",
                    defaultValue: "from-internal",
                    placeholder: "from-internal",
                    info: "Dialplan context for this extension",
                    description: "Advanced: Change only if you know what you're doing"
                },
                {
                    name: "ring_timeout",
                    label: "Ring Timeout (seconds)",
                    type: "number",
                    group: "advanced",
                    defaultValue: 20,
                    validation: { min: 5, max: 120 },
                    info: "How long to ring before going to voicemail/forwarding"
                },
                {
                    name: "call_recording",
                    label: "Call Recording",
                    type: "select",
                    group: "advanced",
                    defaultValue: "disabled",
                    options: [
                        { label: "Disabled", value: "disabled" },
                        { label: "Always", value: "always" },
                        { label: "On Demand", value: "on-demand" },
                    ],
                    info: "Call recording mode for this extension"
                },
                {
                    name: "emergency_cid",
                    label: "Emergency Caller ID",
                    type: "string",
                    group: "advanced",
                    placeholder: "+1234567890",
                    info: "Caller ID to use for emergency calls (E911)",
                    description: "Important for proper emergency service location"
                },
                {
                    name: "outbound_cid",
                    label: "Outbound Caller ID",
                    type: "string",
                    group: "advanced",
                    placeholder: "+1234567890",
                    info: "Caller ID to use for outbound calls",
                    description: "Override default caller ID for outbound calls"
                },
            ]
        }
    ]
};
