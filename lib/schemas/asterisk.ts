import { ConfigModuleSchema } from "@/lib/schema-types";

export const asteriskSchema: ConfigModuleSchema = {
    filename: "asterisk",
    title: "Asterisk Configuration",
    description: "Core Asterisk system configuration including directories, options, and system behavior",
    icon: "settings",
    sections: [
        {
            type: "directories",
            label: "Directories",
            description: "Asterisk directory paths",
            fields: [
                { name: "astetcdir", label: "Config Directory", type: "string", defaultValue: "/etc/asterisk", info: "Directory containing configuration files" },
                { name: "astmoddir", label: "Modules Directory", type: "string", defaultValue: "/usr/lib/asterisk/modules", info: "Directory containing Asterisk modules" },
                { name: "astvarlibdir", label: "Var Lib Directory", type: "string", defaultValue: "/var/lib/asterisk", info: "Directory for variable data" },
                { name: "astdbdir", label: "Database Directory", type: "string", defaultValue: "/var/lib/asterisk", info: "Directory for Asterisk database" },
                { name: "astkeydir", label: "Keys Directory", type: "string", defaultValue: "/var/lib/asterisk", info: "Directory for encryption keys" },
                { name: "astdatadir", label: "Data Directory", type: "string", defaultValue: "/var/lib/asterisk", info: "Directory for data files" },
                { name: "astagidir", label: "AGI Directory", type: "string", defaultValue: "/var/lib/asterisk/agi-bin", info: "Directory for AGI scripts" },
                { name: "astspooldir", label: "Spool Directory", type: "string", defaultValue: "/var/spool/asterisk", info: "Directory for spool files" },
                { name: "astrundir", label: "Run Directory", type: "string", defaultValue: "/var/run/asterisk", info: "Directory for runtime files (PID, sockets)" },
                { name: "astlogdir", label: "Log Directory", type: "string", defaultValue: "/var/log/asterisk", info: "Directory for log files" },
                { name: "astsbindir", label: "Sbin Directory", type: "string", defaultValue: "/usr/sbin", info: "Directory for system binaries" },
            ]
        },
        {
            type: "options",
            label: "Options",
            description: "Core Asterisk system options and behavior",
            groups: [
                { name: "logging", label: "Logging & Debug", description: "Logging and debug options" },
                { name: "performance", label: "Performance & Limits", description: "Resource limits and performance tuning" },
                { name: "media", label: "Media & Codecs", description: "Media handling and codec options" },
                { name: "system", label: "System & Security", description: "System behavior and security settings" },
                { name: "display", label: "Display & UI", description: "Console display options" },
                { name: "advanced", label: "Advanced Options", description: "Additional system settings", collapsed: true },
            ],
            fields: [
                // Logging & Debug
                { name: "verbose", label: "Verbose Level", type: "number", group: "logging", defaultValue: 0, validation: { min: 0, max: 10 }, info: "Verbosity level for console output" },
                { name: "debug", label: "Debug Level", type: "number", group: "logging", defaultValue: 0, validation: { min: 0, max: 10 }, info: "Debug level for console output" },
                { name: "trace", label: "Trace Level", type: "number", group: "logging", defaultValue: 0, info: "Trace level for detailed debugging" },
                { name: "refdebug", label: "Reference Debug", type: "boolean", group: "logging", defaultValue: false, info: "Enable reference count debug logging" },
                { name: "quiet", label: "Quiet Mode", type: "boolean", group: "logging", defaultValue: false, info: "Suppress console output (same as -q)" },
                { name: "timestamp", label: "Timestamps", type: "boolean", group: "logging", defaultValue: false, info: "Add timestamps to console output (same as -T)" },
                { name: "dontwarn", label: "Don't Warn", type: "boolean", group: "logging", defaultValue: false, info: "Disable some warnings" },
                { name: "dumpcore", label: "Dump Core", type: "boolean", group: "logging", defaultValue: false, info: "Dump core on crash (same as -g)" },

                // Performance & Limits
                { name: "maxcalls", label: "Max Calls", type: "number", group: "performance", defaultValue: 0, info: "Maximum concurrent calls allowed (0 = unlimited)" },
                { name: "maxload", label: "Max Load", type: "number", group: "performance", defaultValue: 0, info: "Stop accepting calls if load average exceeds this (0 = disabled)" },
                { name: "maxfiles", label: "Max Files", type: "number", group: "performance", defaultValue: 1000, info: "Maximum number of open files" },
                { name: "minmemfree", label: "Min Memory Free (MB)", type: "number", group: "performance", defaultValue: 0, info: "Stop accepting calls if free memory drops below this in MB" },
                { name: "highpriority", label: "High Priority", type: "boolean", group: "performance", defaultValue: false, info: "Run with realtime priority (same as -p)" },

                // Media & Codecs
                { name: "cache_media_frames", label: "Cache Media Frames", type: "boolean", group: "media", defaultValue: true, info: "Cache media frames for performance" },
                { name: "cache_record_files", label: "Cache Record Files", type: "boolean", group: "media", defaultValue: false, info: "Cache recorded files to another directory" },
                { name: "record_cache_dir", label: "Record Cache Directory", type: "string", group: "media", defaultValue: "/tmp", dependsOn: { field: "cache_record_files", value: true }, info: "Directory for cached recordings" },
                { name: "transmit_silence", label: "Transmit Silence", type: "boolean", group: "media", defaultValue: false, info: "Transmit silence during wait/record/DTMF states" },
                { name: "transcode_via_sln", label: "Transcode via SLIN", type: "boolean", group: "media", defaultValue: false, info: "Build transcode paths via signed linear format" },
                { name: "rtp_use_dynamic", label: "RTP Use Dynamic", type: "boolean", group: "media", defaultValue: true, info: "Assign RTP dynamic payload types per instance" },
                { name: "rtp_pt_dynamic", label: "RTP PT Dynamic", type: "number", group: "media", defaultValue: 96, validation: { min: 35, max: 127 }, info: "Starting point for dynamic RTP payload types" },
                { name: "mindtmfduration", label: "Min DTMF Duration", type: "number", group: "media", defaultValue: 80, info: "Minimum DTMF duration in milliseconds" },

                // System & Security
                { name: "runuser", label: "Run User", type: "string", group: "system", placeholder: "asterisk", info: "User to run Asterisk as" },
                { name: "rungroup", label: "Run Group", type: "string", group: "system", placeholder: "asterisk", info: "Group to run Asterisk as" },
                { name: "systemname", label: "System Name", type: "string", group: "system", placeholder: "my_system", info: "Prefix uniqueid with system name for global uniqueness" },
                { name: "autosystemname", label: "Auto System Name", type: "boolean", group: "system", defaultValue: false, info: "Automatically set systemname to hostname" },
                { name: "entityid", label: "Entity ID", type: "string", group: "system", placeholder: "00:11:22:33:44:55", validation: { regex: /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/, message: "Must be MAC address format" }, info: "Entity ID in MAC address format" },
                { name: "live_dangerously", label: "Live Dangerously", type: "boolean", group: "system", defaultValue: false, info: "Enable dangerous dialplan functions (SHELL, etc.)" },
                { name: "execincludes", label: "Exec Includes", type: "boolean", group: "system", defaultValue: false, info: "Support #exec in config files" },
                { name: "lockconfdir", label: "Lock Config Directory", type: "boolean", group: "system", defaultValue: false, info: "Lock the configuration directory" },

                // Display & UI
                { name: "console", label: "Console Mode", type: "boolean", group: "display", defaultValue: false, info: "Run as console (same as -c)" },
                { name: "nocolor", label: "No Color", type: "boolean", group: "display", defaultValue: false, info: "Disable console colors" },
                { name: "lightbackground", label: "Light Background", type: "boolean", group: "display", defaultValue: false, info: "Optimize colors for light terminal background" },
                { name: "forceblackbackground", label: "Force Black Background", type: "boolean", group: "display", defaultValue: false, info: "Force terminal background to black" },
                { name: "hideconnect", label: "Hide Connect", type: "boolean", group: "display", defaultValue: false, info: "Hide remote console connect/disconnect messages" },

                // Advanced Options
                { name: "alwaysfork", label: "Always Fork", type: "boolean", group: "advanced", defaultValue: false, info: "Always fork (same as -F)" },
                { name: "nofork", label: "No Fork", type: "boolean", group: "advanced", defaultValue: false, info: "Don't fork (same as -f)" },
                { name: "initcrypto", label: "Init Crypto", type: "boolean", group: "advanced", defaultValue: false, info: "Initialize crypto keys (same as -i)" },
                { name: "languageprefix", label: "Language Prefix", type: "boolean", group: "advanced", defaultValue: false, info: "Use new sound prefix path syntax" },
                { name: "defaultlanguage", label: "Default Language", type: "string", group: "advanced", defaultValue: "en", placeholder: "en", info: "Default language for prompts" },
                { name: "documentation_language", label: "Documentation Language", type: "string", group: "advanced", defaultValue: "en_US", placeholder: "en_US", info: "Language for documentation display" },
                {
                    name: "stdexten", label: "Std Extension", type: "select", group: "advanced", defaultValue: "gosub", options: [
                        { label: "Gosub", value: "gosub" }
                    ], info: "How to invoke extensions.conf stdexten"
                },
                { name: "hide_messaging_ami_events", label: "Hide Messaging AMI Events", type: "boolean", group: "advanced", defaultValue: false, info: "Suppress Message/ast_msg_queue AMI events" },
                { name: "sounds_search_custom_dir", label: "Sounds Search Custom Dir", type: "boolean", group: "advanced", defaultValue: false, info: "Search sounds/custom directory first" },
                {
                    name: "channel_storage_backend", label: "Channel Storage Backend", type: "select", group: "advanced", defaultValue: "ao2_legacy", options: [
                        { label: "AO2 Legacy", value: "ao2_legacy" },
                        { label: "C++ Map Name ID", value: "cpp_map_name_id" }
                    ], info: "Channel storage backend to use"
                },
                { name: "disable_remote_console_shell", label: "Disable Remote Console Shell", type: "boolean", group: "advanced", defaultValue: false, info: "Prevent remote console from executing shell commands" },
            ]
        },
        {
            type: "files",
            label: "Files",
            description: "File permissions and ownership",
            fields: [
                { name: "astctlpermissions", label: "Control Socket Permissions", type: "string", defaultValue: "0660", placeholder: "0660", info: "Permissions for asterisk.ctl socket" },
                { name: "astctlowner", label: "Control Socket Owner", type: "string", defaultValue: "root", placeholder: "root", info: "Owner of asterisk.ctl socket" },
                { name: "astctlgroup", label: "Control Socket Group", type: "string", defaultValue: "apache", placeholder: "apache", info: "Group of asterisk.ctl socket" },
                { name: "astctl", label: "Control Socket Name", type: "string", defaultValue: "asterisk.ctl", info: "Name of control socket file" },
            ]
        }
    ]
};
