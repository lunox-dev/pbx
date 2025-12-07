import { ConfigModuleSchema } from "@/lib/schema-types";

export const queuesSchema: ConfigModuleSchema = {
    filename: "queues",
    title: "Queues Configuration",
    description: "Configure call queues for distributing calls to multiple agents",
    icon: "users",
    sections: [
        {
            type: "general",
            label: "General Settings",
            description: "Global queue configuration options",
            fields: [
                { name: "persistentmembers", label: "Persistent Members", type: "boolean", defaultValue: true, info: "Store dynamic members in astdb for persistence across restarts" },
                { name: "autofill", label: "Autofill", type: "boolean", defaultValue: true, info: "Push multiple calls through simultaneously until no more waiting callers or available members" },
                {
                    name: "monitor-type", label: "Monitor Type", type: "select", defaultValue: "MixMonitor", options: [
                        { label: "MixMonitor", value: "MixMonitor" }
                    ], info: "Recording method to use"
                },
                { name: "shared_lastcall", label: "Shared Last Call", type: "boolean", defaultValue: false, info: "Share lastcall and calls received across queues for members in multiple queues" },
                { name: "negative_penalty_invalid", label: "Negative Penalty Invalid", type: "boolean", defaultValue: false, info: "Treat members with negative penalty as logged off" },
                { name: "log_membername_as_agent", label: "Log Member Name as Agent", type: "boolean", defaultValue: false, info: "Log membername instead of interface when state_interface is set" },
                { name: "log-caller-id-name", label: "Log Caller ID Name", type: "boolean", defaultValue: false, info: "Write Caller ID Name to queue log" },
                { name: "log-restricted-caller-id", label: "Log Restricted Caller ID", type: "boolean", defaultValue: true, info: "Store restricted Caller ID in queue log" },
                { name: "force_longest_waiting_caller", label: "Force Longest Waiting Caller", type: "boolean", defaultValue: false, info: "Ensure callers are offered in order across multiple queues" },
                { name: "log_unpause_on_reason_change", label: "Log Unpause on Reason Change", type: "boolean", defaultValue: false, info: "Add unpause event to queue log when pause is sent twice with different reason" },
            ]
        },
        {
            type: "queue",
            label: "Queue",
            description: "Call queue definition for distributing calls to agents",
            icon: "phone-incoming",
            groups: [
                { name: "basic", label: "Basic Settings", description: "Essential queue configuration" },
                { name: "strategy", label: "Ring Strategy", description: "How calls are distributed to members" },
                { name: "timing", label: "Timing & Retry", description: "Call timeout and retry settings" },
                { name: "announcements", label: "Announcements", description: "Position and hold time announcements" },
                { name: "music", label: "Music & Sounds", description: "Music on hold and announcement sounds" },
                { name: "members", label: "Queue Members", description: "Agent/member configuration" },
                { name: "behavior", label: "Queue Behavior", description: "Join/leave and autopause settings" },
                { name: "recording", label: "Call Recording", description: "Monitor and recording options" },
                { name: "advanced", label: "Advanced Options", description: "Additional queue settings", collapsed: true },
            ],
            fields: [
                // Basic Settings
                { name: "maxlen", label: "Max Length", type: "number", group: "basic", defaultValue: 0, info: "Maximum number of callers allowed in queue (0 = unlimited)" },
                { name: "weight", label: "Weight", type: "number", group: "basic", defaultValue: 0, info: "Queue priority when same channel is in multiple queues (higher = first)" },
                { name: "servicelevel", label: "Service Level", type: "number", group: "basic", defaultValue: 60, info: "Seconds for service level statistics threshold" },
                { name: "context", label: "Context", type: "string", group: "basic", placeholder: "qoutcon", info: "Dialplan context for caller to exit queue via extension" },

                // Ring Strategy
                {
                    name: "strategy", label: "Strategy", type: "select", group: "strategy", defaultValue: "ringall", options: [
                        { label: "Ring All", value: "ringall" },
                        { label: "Least Recent", value: "leastrecent" },
                        { label: "Fewest Calls", value: "fewestcalls" },
                        { label: "Random", value: "random" },
                        { label: "Round Robin (Memory)", value: "rrmemory" },
                        { label: "Round Robin (Ordered)", value: "rrordered" },
                        { label: "Linear", value: "linear" },
                        { label: "Weighted Random", value: "wrandom" }
                    ], info: "Method for distributing calls to available members"
                },
                { name: "penaltymemberslimit", label: "Penalty Members Limit", type: "number", group: "strategy", defaultValue: 0, info: "Disregard penalty when queue has X or fewer members (0 = always use penalty)" },

                // Timing & Retry
                { name: "timeout", label: "Timeout", type: "number", group: "timing", defaultValue: 15, info: "Seconds to ring a member before trying next" },
                { name: "retry", label: "Retry", type: "number", group: "timing", defaultValue: 5, info: "Seconds to wait before trying all members again" },
                {
                    name: "timeoutpriority", label: "Timeout Priority", type: "select", group: "timing", defaultValue: "app", options: [
                        { label: "Application", value: "app" },
                        { label: "Config", value: "conf" }
                    ], info: "Which timeout takes priority: Queue() app argument or config file"
                },
                { name: "timeoutrestart", label: "Timeout Restart", type: "boolean", group: "timing", defaultValue: false, info: "Reset timeout if member returns BUSY or CONGESTION" },
                { name: "wrapuptime", label: "Wrapup Time", type: "number", group: "timing", defaultValue: 0, info: "Seconds after call before member can take another call" },
                { name: "memberdelay", label: "Member Delay", type: "number", group: "timing", defaultValue: 0, info: "Seconds to delay before connecting caller to member" },

                // Announcements
                { name: "announce-frequency", label: "Announce Frequency", type: "number", group: "announcements", defaultValue: 0, info: "Seconds between position/holdtime announcements (0 = disabled)" },
                { name: "min-announce-frequency", label: "Min Announce Frequency", type: "number", group: "announcements", defaultValue: 15, info: "Minimum seconds between announcements" },
                {
                    name: "announce-holdtime", label: "Announce Hold Time", type: "select", group: "announcements", defaultValue: "no", options: [
                        { label: "No", value: "no" },
                        { label: "Yes", value: "yes" },
                        { label: "Once", value: "once" }
                    ], info: "Include estimated hold time in announcements"
                },
                {
                    name: "announce-position", label: "Announce Position", type: "select", group: "announcements", defaultValue: "yes", options: [
                        { label: "Yes", value: "yes" },
                        { label: "No", value: "no" },
                        { label: "Limit", value: "limit" },
                        { label: "More", value: "more" }
                    ], info: "Announce caller's position in queue"
                },
                { name: "announce-position-limit", label: "Announce Position Limit", type: "number", group: "announcements", defaultValue: 5, info: "Position limit for 'limit' or 'more' announce-position modes" },
                {
                    name: "announce-round-seconds", label: "Announce Round Seconds", type: "select", group: "announcements", defaultValue: 0, options: [
                        { label: "No Rounding", value: "0" },
                        { label: "5 seconds", value: "5" },
                        { label: "10 seconds", value: "10" },
                        { label: "15 seconds", value: "15" },
                        { label: "20 seconds", value: "20" },
                        { label: "30 seconds", value: "30" }
                    ], info: "Round seconds in hold time announcements"
                },
                { name: "announce-position-only-up", label: "Announce Position Only Up", type: "boolean", group: "announcements", defaultValue: false, info: "Only announce position if it improved since last announcement" },
                { name: "announce-to-first-user", label: "Announce to First User", type: "boolean", group: "announcements", defaultValue: false, info: "Play announcements to first user waiting" },
                { name: "reportholdtime", label: "Report Hold Time", type: "boolean", group: "announcements", defaultValue: false, info: "Report caller's hold time to member before connecting" },

                // Music & Sounds
                { name: "musicclass", label: "Music Class", type: "string", group: "music", defaultValue: "default", component: "sound-picker", info: "Music on hold class or sound file" },
                { name: "announce", label: "Member Announcement", type: "string", group: "music", component: "sound-picker", info: "Sound played to member when they answer (e.g., which queue)" },
                { name: "queue-callerannounce", label: "Caller Announcement", type: "string", group: "music", component: "sound-picker", info: "Sound played to caller before bridging with member" },
                { name: "periodic-announce", label: "Periodic Announcements", type: "string", group: "music", multiValue: true, component: "sound-picker", description: "Comma-separated periodic announcements", info: "Sounds played periodically to waiting callers" },
                { name: "periodic-announce-frequency", label: "Periodic Announce Frequency", type: "number", group: "music", defaultValue: 60, info: "Seconds between periodic announcements" },
                { name: "periodic-announce-startdelay", label: "Periodic Announce Start Delay", type: "number", group: "music", defaultValue: 0, info: "Seconds after entering queue before first periodic announcement" },
                { name: "random-periodic-announce", label: "Random Periodic Announce", type: "boolean", group: "music", defaultValue: false, info: "Play periodic announcements in random order" },
                { name: "relative-periodic-announce", label: "Relative Periodic Announce", type: "boolean", group: "music", defaultValue: false, info: "Time periodic announcements from end of previous announcement" },

                // Queue Members
                { name: "member", label: "Members", type: "string", group: "members", multiValue: true, placeholder: "PJSIP/101,0,Agent Name", description: "Queue members (one per line)", info: "Format: interface,penalty,membername,state_interface,ringinuse,wrapuptime,paused" },
                { name: "extensions", label: "Extensions", type: "string", group: "members", multiValue: true, placeholder: "101", description: "Extension numbers for queue members", info: "Extension numbers that can be dialed to reach queue members directly" },
                { name: "ringinuse", label: "Ring In Use", type: "boolean", group: "members", defaultValue: false, info: "Ring members whose devices are known to be in use" },
                { name: "setinterfacevar", label: "Set Interface Variables", type: "boolean", group: "members", defaultValue: false, info: "Set MEMBER* variables on caller and member channels" },
                { name: "setqueueentryvar", label: "Set Queue Entry Variables", type: "boolean", group: "members", defaultValue: false, info: "Set QEHOLDTIME and QEORIGINALPOS variables" },
                { name: "setqueuevar", label: "Set Queue Variables", type: "boolean", group: "members", defaultValue: false, info: "Set QUEUE* variables on channels" },
                { name: "membergosub", label: "Member Gosub", type: "string", group: "members", placeholder: "gosub_context,arg1,arg2", info: "Gosub to run when connected to member" },

                // Queue Behavior
                { name: "joinempty", label: "Join Empty", type: "string", group: "behavior", defaultValue: "yes", placeholder: "paused,invalid", description: "When to allow joining empty queue", info: "Comma-separated: paused,penalty,inuse,ringing,unavailable,invalid,unknown,wrapup" },
                { name: "leavewhenempty", label: "Leave When Empty", type: "string", group: "behavior", defaultValue: "no", placeholder: "unavailable,invalid", description: "When to remove caller from empty queue", info: "Comma-separated: paused,penalty,inuse,ringing,unavailable,invalid,unknown,wrapup" },
                {
                    name: "autopause", label: "Auto Pause", type: "select", group: "behavior", defaultValue: "no", options: [
                        { label: "No", value: "no" },
                        { label: "Yes (This Queue)", value: "yes" },
                        { label: "All (All Queues)", value: "all" }
                    ], info: "Pause member if they fail to answer"
                },
                { name: "autopausedelay", label: "Auto Pause Delay", type: "number", group: "behavior", defaultValue: 0, info: "Seconds from last call before autopause takes effect" },
                { name: "autopausebusy", label: "Auto Pause Busy", type: "boolean", group: "behavior", defaultValue: false, info: "Pause member when device reports busy" },
                { name: "autopauseunavail", label: "Auto Pause Unavailable", type: "boolean", group: "behavior", defaultValue: false, info: "Pause member when device reports congestion" },
                { name: "defaultrule", label: "Default Rule", type: "string", group: "behavior", placeholder: "myrule", info: "Default penalty rule from queuerules.conf" },

                // Call Recording
                {
                    name: "monitor-format", label: "Monitor Format", type: "select", group: "recording", options: [
                        { label: "WAV", value: "wav" },
                        { label: "GSM", value: "gsm" },
                        { label: "WAV49", value: "wav49" }
                    ], info: "Recording file format (leave empty to disable)"
                },
                {
                    name: "monitor-type", label: "Monitor Type", type: "select", group: "recording", defaultValue: "MixMonitor", options: [
                        { label: "MixMonitor", value: "MixMonitor" }
                    ], info: "Recording method"
                },

                // Advanced Options
                { name: "autofill", label: "Autofill", type: "boolean", group: "advanced", defaultValue: true, info: "Override global autofill setting for this queue" },
                { name: "queue-youarenext", label: "Sound: You Are Next", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-thereare", label: "Sound: There Are", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-callswaiting", label: "Sound: Calls Waiting", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-quantity1", label: "Sound: Quantity 1", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-quantity2", label: "Sound: Quantity 2", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-holdtime", label: "Sound: Hold Time", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-minute", label: "Sound: Minute", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-minutes", label: "Sound: Minutes", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-seconds", label: "Sound: Seconds", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-thankyou", label: "Sound: Thank You", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "queue-reporthold", label: "Sound: Report Hold", type: "string", group: "advanced", component: "sound-picker", advanced: true },
                { name: "notify_early_inuse_ringing", label: "Notify Early Inuse Ringing", type: "boolean", group: "advanced", defaultValue: false, advanced: true, info: "Notify dialog-info 'early' on INUSE && RINGING state" },
            ]
        }
    ]
};
