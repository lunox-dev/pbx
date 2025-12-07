import { ConfigModuleSchema } from "@/lib/schema-types";

export const httpSchema: ConfigModuleSchema = {
    filename: "http",
    title: "HTTP Server Configuration",
    description: "Built-in HTTP/HTTPS server for ARI, WebSocket, and web interfaces",
    icon: "globe",
    sections: [
        {
            type: "general",
            label: "General Settings",
            description: "HTTP/HTTPS server configuration",
            groups: [
                { name: "basic", label: "Basic Settings", description: "Core HTTP server options" },
                { name: "tls", label: "TLS/HTTPS", description: "HTTPS and TLS configuration" },
                { name: "sessions", label: "Session Management", description: "Session limits and timeouts" },
            ],
            fields: [
                // Basic Settings
                { name: "enabled", label: "Enabled", type: "boolean", group: "basic", defaultValue: true, info: "Enable HTTP server" },
                { name: "bindaddr", label: "Bind Address", type: "string", group: "basic", defaultValue: "0.0.0.0", placeholder: "0.0.0.0", info: "IP address to bind HTTP server to" },
                { name: "bindport", label: "Bind Port", type: "number", group: "basic", defaultValue: 8088, validation: { min: 1, max: 65535 }, info: "TCP port for HTTP server" },
                { name: "prefix", label: "Prefix", type: "string", group: "basic", defaultValue: "asterisk", placeholder: "asterisk", info: "URL prefix for HTTP server" },
                { name: "enablestatic", label: "Enable Static", type: "boolean", group: "basic", defaultValue: false, info: "Enable serving static content" },
                { name: "redirect", label: "Redirect", type: "string", group: "basic", placeholder: "/", info: "Redirect root URL to this path" },

                // TLS/HTTPS
                { name: "tlsenable", label: "TLS Enable", type: "boolean", group: "tls", defaultValue: false, info: "Enable HTTPS server" },
                { name: "tlsbindaddr", label: "TLS Bind Address", type: "string", group: "tls", defaultValue: "0.0.0.0:8089", placeholder: "0.0.0.0:8089", dependsOn: { field: "tlsenable", value: true }, info: "IP:port for HTTPS server" },
                { name: "tlscertfile", label: "TLS Certificate File", type: "string", group: "tls", placeholder: "/etc/asterisk/keys/asterisk.pem", dependsOn: { field: "tlsenable", value: true }, info: "Path to TLS certificate file" },
                { name: "tlsprivatekey", label: "TLS Private Key", type: "string", group: "tls", placeholder: "/etc/asterisk/keys/asterisk.key", dependsOn: { field: "tlsenable", value: true }, info: "Path to TLS private key file" },
                { name: "tlscipher", label: "TLS Cipher", type: "string", group: "tls", placeholder: "ECDHE-RSA-AES256-GCM-SHA384", dependsOn: { field: "tlsenable", value: true }, info: "OpenSSL cipher string for TLS" },
                { name: "tlscafile", label: "TLS CA File", type: "string", group: "tls", placeholder: "/etc/asterisk/keys/ca.crt", dependsOn: { field: "tlsenable", value: true }, info: "Path to CA certificate file" },
                { name: "tlscapath", label: "TLS CA Path", type: "string", group: "tls", placeholder: "/etc/asterisk/keys/", dependsOn: { field: "tlsenable", value: true }, info: "Path to directory containing CA certificates" },
                { name: "tlsverifyclient", label: "TLS Verify Client", type: "boolean", group: "tls", defaultValue: false, dependsOn: { field: "tlsenable", value: true }, info: "Require and verify client certificates" },

                // Session Management
                { name: "sessionlimit", label: "Session Limit", type: "number", group: "sessions", defaultValue: 100, info: "Maximum number of HTTP sessions" },
                { name: "session_inactivity", label: "Session Inactivity", type: "number", group: "sessions", defaultValue: 30000, info: "Session timeout in milliseconds" },
                { name: "session_keep_alive", label: "Session Keep Alive", type: "number", group: "sessions", defaultValue: 15000, info: "Keep-alive interval in milliseconds" },
            ]
        }
    ]
};
