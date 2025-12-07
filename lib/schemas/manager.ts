import { ConfigModuleSchema } from "@/lib/schema-types";

export const managerSchema: ConfigModuleSchema = {
    filename: "manager",
    title: "AMI Configuration",
    description: "Asterisk Manager Interface (AMI) configuration for remote management",
    icon: "terminal",
    sections: [
        {
            type: "general",
            label: "General Settings",
            description: "Global AMI settings",
            fields: [
                { name: "enabled", label: "Enabled", type: "boolean", defaultValue: true, info: "Enable/disable AMI" },
                { name: "port", label: "Port", type: "number", defaultValue: 5038, validation: { min: 1, max: 65535 }, info: "TCP port for AMI connections" },
                { name: "bindaddr", label: "Bind Address", type: "string", defaultValue: "0.0.0.0", placeholder: "0.0.0.0", info: "IP address to bind to" },
                { name: "displayconnects", label: "Display Connects", type: "boolean", defaultValue: true, info: "Display AMI connection messages" },
                { name: "timestampevents", label: "Timestamp Events", type: "boolean", defaultValue: false, info: "Add timestamps to AMI events" },
                { name: "httptimeout", label: "HTTP Timeout", type: "number", defaultValue: 60, info: "HTTP/HTTPS timeout in seconds" },
                { name: "brokeneventsaction", label: "Broken Events Action", type: "boolean", defaultValue: false, info: "Send events as individual actions" },
                { name: "webenabled", label: "Web Enabled", type: "boolean", defaultValue: false, info: "Enable HTTP/HTTPS access to AMI" },
                { name: "allowmultiplelogin", label: "Allow Multiple Login", type: "boolean", defaultValue: true, info: "Allow same user to login multiple times" },
            ]
        },
        {
            type: "user",
            label: "AMI User",
            description: "AMI user account with permissions",
            groups: [
                { name: "auth", label: "Authentication", description: "User credentials" },
                { name: "access", label: "Access Control", description: "IP-based access restrictions" },
                { name: "permissions", label: "Permissions", description: "Read/write permissions" },
            ],
            fields: [
                // Authentication
                { name: "secret", label: "Secret/Password", type: "string", group: "auth", required: true, info: "Password for this AMI user" },
                { name: "writetimeout", label: "Write Timeout", type: "number", group: "auth", defaultValue: 100, info: "Write timeout in milliseconds" },

                // Access Control
                { name: "deny", label: "Deny", type: "string", group: "access", multiValue: true, defaultValue: "0.0.0.0/0.0.0.0", placeholder: "0.0.0.0/0.0.0.0", description: "IP addresses to deny", info: "CIDR notation for denied IPs" },
                { name: "permit", label: "Permit", type: "string", group: "access", multiValue: true, defaultValue: "127.0.0.1/255.255.255.0", placeholder: "192.168.1.0/24", description: "IP addresses to permit", info: "CIDR notation for permitted IPs" },

                // Permissions
                { name: "read", label: "Read Permissions", type: "string", group: "permissions", defaultValue: "system,call,log,verbose,command,agent,user,config", description: "Comma-separated read permissions", info: "Events this user can read: system,call,log,verbose,agent,user,config,dtmf,reporting,cdr,dialplan,originate,agi,cc,aoc,test,security,message,all" },
                { name: "write", label: "Write Permissions", type: "string", group: "permissions", defaultValue: "system,call,log,verbose,command,agent,user,config", description: "Comma-separated write permissions", info: "Actions this user can execute: system,call,log,verbose,agent,user,config,command,dtmf,reporting,cdr,dialplan,originate,agi,cc,aoc,test,security,message,all" },
                { name: "eventfilter", label: "Event Filter", type: "string", group: "permissions", description: "Filter events by pattern", info: "Regular expression to filter events" },
                { name: "displayconnects", label: "Display Connects", type: "boolean", group: "permissions", info: "Override global displayconnects for this user" },
            ]
        }
    ]
};
