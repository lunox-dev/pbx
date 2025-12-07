import { ConfigModuleSchema } from "@/lib/schema-types";

export const voicemailSchema: ConfigModuleSchema = {
    filename: "voicemail",
    title: "Voicemail Configuration",
    description: "Configure voicemail boxes and settings",
    icon: "voicemail",
    sections: [
        {
            type: "general",
            label: "General Settings",
            description: "Global voicemail settings",
            groups: [
                { name: "storage", label: "Storage & Format", description: "Message storage and format options" },
                { name: "limits", label: "Limits & Thresholds", description: "Message and recording limits" },
                { name: "email", label: "Email Settings", description: "Email notification configuration" },
                { name: "behavior", label: "Behavior & Features", description: "Voicemail system behavior" },
            ],
            fields: [
                // Storage & Format
                { name: "format", label: "Format", type: "string", group: "storage", defaultValue: "wav49|gsm|wav", description: "Recording formats (pipe-separated)", info: "Formats to store voicemail in, in order of preference" },
                { name: "serveremail", label: "Server Email", type: "string", group: "storage", defaultValue: "asterisk", placeholder: "voicemail@example.com", info: "From address for voicemail emails" },
                { name: "attach", label: "Attach Recording", type: "boolean", group: "storage", defaultValue: true, info: "Attach voicemail recording to email" },
                { name: "mailcmd", label: "Mail Command", type: "string", group: "storage", defaultValue: "/usr/sbin/sendmail -t", info: "Command to send email" },

                // Limits & Thresholds
                { name: "maxmsg", label: "Max Messages", type: "number", group: "limits", defaultValue: 100, info: "Maximum messages per folder" },
                { name: "maxsecs", label: "Max Seconds", type: "number", group: "limits", defaultValue: 180, info: "Maximum message length in seconds" },
                { name: "minsecs", label: "Min Seconds", type: "number", group: "limits", defaultValue: 3, info: "Minimum message length in seconds" },
                { name: "maxgreet", label: "Max Greeting", type: "number", defaultValue: 60, group: "limits", info: "Maximum greeting length in seconds" },
                { name: "maxsilence", label: "Max Silence", type: "number", defaultValue: 0, group: "limits", info: "Maximum silence before ending message (0 = disabled)" },
                { name: "silencethreshold", label: "Silence Threshold", type: "number", defaultValue: 128, group: "limits", info: "Silence detection threshold" },
                { name: "maxlogins", label: "Max Logins", type: "number", defaultValue: 3, group: "limits", info: "Maximum failed login attempts" },
                { name: "minpassword", label: "Min Password Length", type: "number", defaultValue: 0, group: "limits", info: "Minimum password length (0 = no minimum)" },

                // Email Settings
                { name: "fromstring", label: "From String", type: "string", group: "email", defaultValue: "The Asterisk PBX", info: "From name for voicemail emails" },
                { name: "emailsubject", label: "Email Subject", type: "string", group: "email", defaultValue: "[PBX]: New message ${VM_MSGNUM} in mailbox ${VM_MAILBOX}", info: "Subject line for voicemail emails" },
                { name: "emailbody", label: "Email Body", type: "string", group: "email", description: "Email body template", info: "Body text for voicemail emails (supports variables)" },
                { name: "emaildateformat", label: "Email Date Format", type: "string", group: "email", defaultValue: "%A, %B %d, %Y at %r", info: "Date format for emails (strftime format)" },
                { name: "pagerfromstring", label: "Pager From String", type: "string", group: "email", defaultValue: "The Asterisk PBX", info: "From name for pager emails" },
                { name: "pagersubject", label: "Pager Subject", type: "string", group: "email", defaultValue: "New VM", info: "Subject for pager notifications" },
                { name: "pagerbody", label: "Pager Body", type: "string", group: "email", defaultValue: "New ${VM_DUR} long msg in box ${VM_MAILBOX}", info: "Body for pager notifications" },

                // Behavior & Features
                { name: "skipms", label: "Skip Milliseconds", type: "number", group: "behavior", defaultValue: 3000, info: "Milliseconds to skip forward/back" },
                { name: "charset", label: "Character Set", type: "string", group: "behavior", defaultValue: "ISO-8859-1", info: "Character set for emails" },
                { name: "tz", label: "Timezone", type: "string", group: "behavior", defaultValue: "central", info: "Default timezone" },
                { name: "cidinternalcontexts", label: "CID Internal Contexts", type: "string", group: "behavior", description: "Contexts considered internal", info: "Comma-separated list of contexts" },
                { name: "saydurationm", label: "Say Duration Minimum", type: "number", group: "behavior", defaultValue: 2, info: "Minimum duration to announce in minutes" },
                { name: "dialout", label: "Dialout Context", type: "string", group: "behavior", info: "Context for dialing out from voicemail" },
                { name: "callback", label: "Callback Context", type: "string", group: "behavior", info: "Context for callback from voicemail" },
                { name: "exitcontext", label: "Exit Context", type: "string", group: "behavior", info: "Context to exit to from voicemail" },
                { name: "review", label: "Review", type: "boolean", group: "behavior", defaultValue: false, info: "Allow caller to review message before saving" },
                { name: "operator", label: "Operator", type: "boolean", group: "behavior", defaultValue: false, info: "Allow caller to press 0 for operator" },
                { name: "envelope", label: "Envelope", type: "boolean", group: "behavior", defaultValue: false, info: "Play message envelope (date/time)" },
                { name: "saycid", label: "Say Caller ID", type: "boolean", group: "behavior", defaultValue: false, info: "Say caller ID before playing message" },
                { name: "sendvoicemail", label: "Send Voicemail", type: "boolean", group: "behavior", defaultValue: false, info: "Allow sending voicemail from voicemail menu" },
                { name: "delete", label: "Delete", type: "boolean", group: "behavior", defaultValue: false, info: "Allow deleting messages" },
                { name: "forcename", label: "Force Name", type: "boolean", group: "behavior", defaultValue: false, info: "Force recording of name on first login" },
                { name: "forcegreetings", label: "Force Greetings", type: "boolean", group: "behavior", defaultValue: false, info: "Force recording of greetings on first login" },
            ]
        },
        {
            type: "mailbox",
            label: "Mailbox",
            description: "Individual voicemail box configuration",
            fields: [
                { name: "password", label: "Password", type: "string", required: true, info: "Numeric password for mailbox access" },
                { name: "fullname", label: "Full Name", type: "string", info: "User's full name" },
                { name: "email", label: "Email", type: "string", placeholder: "user@example.com", info: "Email address for notifications" },
                { name: "pager", label: "Pager Email", type: "string", placeholder: "pager@example.com", info: "Pager email address" },
                { name: "tz", label: "Timezone", type: "string", defaultValue: "central", info: "Timezone for this mailbox" },
                { name: "attach", label: "Attach Recording", type: "boolean", info: "Override global attach setting" },
                { name: "saycid", label: "Say Caller ID", type: "boolean", info: "Override global saycid setting" },
                { name: "envelope", label: "Envelope", type: "boolean", info: "Override global envelope setting" },
                { name: "delete", label: "Delete", type: "boolean", info: "Override global delete setting" },
                { name: "volgain", label: "Volume Gain", type: "string", placeholder: "0.0", info: "Volume adjustment for this mailbox" },
            ]
        }
    ]
};
