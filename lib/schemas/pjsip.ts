import { ConfigModuleSchema } from "@/lib/schema-types";

export const pjsipSchema: ConfigModuleSchema = {
    filename: "pjsip",
    title: "PJSIP Configuration",
    description: "Configure SIP endpoints, authentication, transports, and registrations",
    icon: "phone",
    sections: [
        {
            type: "endpoint",
            label: "Endpoint",
            description: "SIP Endpoint definition for phones, trunks, and other SIP devices",
            icon: "user",
            groups: [
                { name: "core", label: "Core Settings", description: "Essential endpoint configuration" },
                { name: "media", label: "Media Settings", description: "Audio/video codec and RTP configuration" },
                { name: "nat", label: "NAT Configuration", description: "Settings for devices behind NAT/firewall" },
                { name: "security", label: "Security & Encryption", description: "DTLS, SRTP, and authentication" },
                { name: "callerid", label: "Caller ID", description: "Caller identification settings" },
                { name: "features", label: "Call Features", description: "Transfer, subscribe, and call handling" },
                { name: "timers", label: "SIP Timers", description: "Session timer configuration" },
                { name: "fax", label: "T.38 Fax", description: "Fax over IP configuration" },
                { name: "advanced", label: "Advanced Options", description: "Additional endpoint settings", collapsed: true },
            ],
            fields: [
                // Core Settings
                { name: "context", label: "Context", type: "string", group: "core", required: true, placeholder: "from-internal", description: "Dialplan context for incoming calls", info: "The dialplan context where incoming calls from this endpoint will be processed" },

                // Auth & AOR Helpers
                { name: "username", label: "SIP Username", type: "string", group: "core", description: "Username for authentication (auto-creates auth section)", info: "The SIP username for registration" },
                { name: "password", label: "SIP Password", type: "string", group: "core", description: "Password for authentication (auto-creates auth section)", info: "The SIP password for registration" },
                { name: "max_contacts", label: "Max Contacts", type: "number", group: "core", defaultValue: 1, description: "Max simultaneous registrations (auto-creates AOR section)", info: "Number of devices that can register to this endpoint" },

                { name: "transport", label: "Transport", type: "string", group: "core", defaultValue: "transport-udp", description: "Transport to use for this endpoint", info: "Reference to a transport section defined in this config" },
                { name: "auth", label: "Auth Section", type: "string", group: "core", description: "Authentication section name", info: "Reference to an auth section for inbound authentication" },
                { name: "aors", label: "AOR Section", type: "string", group: "core", description: "Address of Record section name", info: "Reference to an AOR section containing contact information" },
                { name: "outbound_auth", label: "Outbound Auth", type: "string", group: "core", description: "Auth section for outbound requests", info: "Reference to an auth section for outbound authentication" },

                // Media Settings
                { name: "disallow", label: "Disallow Codecs", type: "string", group: "media", defaultValue: "all", description: "Codecs to disallow", info: "Comma-separated list of codecs to disallow. Use 'all' to disallow all codecs before allowing specific ones" },
                { name: "allow", label: "Allow Codecs", type: "string", group: "media", defaultValue: "ulaw,alaw,gsm", description: "Codecs to allow", info: "Comma-separated list of codecs to allow. Order matters - first codec is preferred" },
                {
                    name: "dtmf_mode", label: "DTMF Mode", type: "select", group: "media", defaultValue: "rfc4733", options: [
                        { label: "RFC 4733 (Recommended)", value: "rfc4733" },
                        { label: "Inband", value: "inband" },
                        { label: "INFO", value: "info" },
                        { label: "Auto", value: "auto" }
                    ], info: "Method for sending DTMF tones. RFC 4733 is recommended for most scenarios"
                },
                { name: "rtp_symmetric", label: "RTP Symmetric", type: "boolean", group: "media", defaultValue: true, info: "Send RTP back to the source address/port from which it was received" },
                { name: "direct_media", label: "Direct Media", type: "boolean", group: "media", defaultValue: false, info: "Allow RTP to flow directly between endpoints without going through Asterisk" },
                { name: "media_address", label: "Media Address", type: "string", group: "media", placeholder: "203.0.113.1", info: "IP address to use in SDP for media handling" },
                { name: "bind_rtp_to_media_address", label: "Bind RTP to Media Address", type: "boolean", group: "media", defaultValue: false, info: "Bind RTP sessions to the media_address" },
                { name: "use_avpf", label: "Use AVPF", type: "boolean", group: "media", defaultValue: false, info: "Use Audio/Video Profile with Feedback (required for WebRTC)" },
                { name: "rtp_keepalive", label: "RTP Keepalive", type: "number", group: "media", placeholder: "15", info: "Interval in seconds to send comfort noise RTP packets when RTP is not flowing" },
                { name: "rtp_timeout", label: "RTP Timeout", type: "number", group: "media", defaultValue: 0, info: "Hang up if RTP is not received for this many seconds when off hold (0 = disabled)" },
                { name: "rtp_timeout_hold", label: "RTP Timeout (Hold)", type: "number", group: "media", defaultValue: 0, info: "Hang up if RTP is not received for this many seconds when on hold (0 = disabled)" },
                { name: "tos_audio", label: "TOS Audio", type: "number", group: "media", defaultValue: 0, validation: { min: 0, max: 255 }, info: "DSCP TOS bits for audio streams" },
                { name: "tos_video", label: "TOS Video", type: "number", group: "media", defaultValue: 0, validation: { min: 0, max: 255 }, info: "DSCP TOS bits for video streams" },
                { name: "cos_audio", label: "COS Audio", type: "number", group: "media", defaultValue: 0, validation: { min: 0, max: 7 }, info: "802.1p priority for audio streams" },
                { name: "cos_video", label: "COS Video", type: "number", group: "media", defaultValue: 0, validation: { min: 0, max: 7 }, info: "802.1p priority for video streams" },
                { name: "max_audio_streams", label: "Max Audio Streams", type: "number", group: "media", defaultValue: 1, info: "Maximum number of negotiated audio streams" },
                { name: "max_video_streams", label: "Max Video Streams", type: "number", group: "media", defaultValue: 1, info: "Maximum number of negotiated video streams" },
                { name: "use_ptime", label: "Use Ptime", type: "boolean", group: "media", defaultValue: false, info: "Use endpoint's requested packetization interval" },
                { name: "asymmetric_rtp_codec", label: "Asymmetric RTP Codec", type: "boolean", group: "media", defaultValue: false, info: "Allow sending and receiving codecs to differ" },
                { name: "transcode_via_sln", label: "Transcode via SLIN", type: "boolean", group: "media", defaultValue: false, advanced: true, info: "Build transcode paths via signed linear format" },

                // NAT Configuration
                { name: "force_rport", label: "Force rport", type: "boolean", group: "nat", defaultValue: true, info: "Force use of return port in Via header" },
                { name: "rewrite_contact", label: "Rewrite Contact", type: "boolean", group: "nat", defaultValue: true, info: "Rewrite Contact header with source IP:port" },
                { name: "ice_support", label: "ICE Support", type: "boolean", group: "nat", defaultValue: false, info: "Enable Interactive Connectivity Establishment for NAT traversal" },
                { name: "disable_direct_media_on_nat", label: "Disable Direct Media on NAT", type: "boolean", group: "nat", defaultValue: false, info: "Disable direct media when NAT is detected" },

                // Security & Encryption
                {
                    name: "media_encryption", label: "Media Encryption", type: "select", group: "security", defaultValue: "no", options: [
                        { label: "No Encryption", value: "no" },
                        { label: "SDES (SRTP)", value: "sdes" },
                        { label: "DTLS (WebRTC)", value: "dtls" }
                    ], info: "Type of media encryption to use"
                },
                { name: "media_encryption_optimistic", label: "Encryption Optimistic", type: "boolean", group: "security", defaultValue: false, dependsOn: { field: "media_encryption", value: "no", operator: "notEquals" }, info: "Use encryption if possible but don't fail if not" },
                {
                    name: "dtls_verify", label: "DTLS Verify", type: "select", group: "security", defaultValue: "no", options: [
                        { label: "No", value: "no" },
                        { label: "Fingerprint", value: "fingerprint" },
                        { label: "Certificate", value: "certificate" }
                    ], dependsOn: { field: "media_encryption", value: "dtls" }, info: "Verify peer DTLS certificate"
                },
                { name: "dtls_cert_file", label: "DTLS Certificate", type: "string", group: "security", dependsOn: { field: "media_encryption", value: "dtls" }, placeholder: "/etc/asterisk/keys/asterisk.pem", info: "Path to DTLS certificate file" },
                { name: "dtls_private_key", label: "DTLS Private Key", type: "string", group: "security", dependsOn: { field: "media_encryption", value: "dtls" }, placeholder: "/etc/asterisk/keys/asterisk.key", info: "Path to DTLS private key file" },
                { name: "dtls_ca_file", label: "DTLS CA File", type: "string", group: "security", dependsOn: { field: "media_encryption", value: "dtls" }, placeholder: "/etc/asterisk/keys/ca.crt", info: "Path to certificate authority certificate" },
                {
                    name: "dtls_setup", label: "DTLS Setup", type: "select", group: "security", defaultValue: "actpass", options: [
                        { label: "Active/Passive", value: "actpass" },
                        { label: "Active", value: "active" },
                        { label: "Passive", value: "passive" }
                    ], dependsOn: { field: "media_encryption", value: "dtls" }, info: "DTLS connection role"
                },
                {
                    name: "dtls_fingerprint", label: "DTLS Fingerprint", type: "select", group: "security", defaultValue: "SHA-256", options: [
                        { label: "SHA-256", value: "SHA-256" },
                        { label: "SHA-1", value: "SHA-1" }
                    ], dependsOn: { field: "media_encryption", value: "dtls" }, info: "Hash algorithm for DTLS fingerprint"
                },
                { name: "dtls_rekey", label: "DTLS Rekey Interval", type: "number", group: "security", defaultValue: 0, dependsOn: { field: "media_encryption", value: "dtls" }, info: "Interval in seconds to renegotiate DTLS (0 = disabled)" },
                { name: "srtp_tag_32", label: "SRTP 32-byte Tags", type: "boolean", group: "security", defaultValue: false, info: "Use 32-byte authentication tags instead of 80-byte" },

                // Caller ID
                { name: "callerid", label: "Caller ID", type: "string", group: "callerid", placeholder: "John Doe <5551234>", description: "Caller ID for this endpoint", info: "Format: Display Name <number>" },
                {
                    name: "callerid_privacy", label: "Caller ID Privacy", type: "select", group: "callerid", defaultValue: "allowed_not_screened", options: [
                        { label: "Allowed Not Screened", value: "allowed_not_screened" },
                        { label: "Allowed Passed Screen", value: "allowed_passed_screen" },
                        { label: "Allowed Failed Screen", value: "allowed_failed_screen" },
                        { label: "Allowed", value: "allowed" },
                        { label: "Prohib Not Screened", value: "prohib_not_screened" },
                        { label: "Prohib Passed Screen", value: "prohib_passed_screen" },
                        { label: "Prohib Failed Screen", value: "prohib_failed_screen" },
                        { label: "Prohib", value: "prohib" },
                        { label: "Unavailable", value: "unavailable" }
                    ], info: "Default privacy level for caller ID"
                },
                { name: "trust_id_inbound", label: "Trust ID Inbound", type: "boolean", group: "callerid", defaultValue: false, info: "Accept caller ID from this endpoint" },
                { name: "trust_id_outbound", label: "Trust ID Outbound", type: "boolean", group: "callerid", defaultValue: false, info: "Send private caller ID details to this endpoint" },
                { name: "send_pai", label: "Send PAI", type: "boolean", group: "callerid", defaultValue: false, info: "Send P-Asserted-Identity header" },
                { name: "send_rpid", label: "Send RPID", type: "boolean", group: "callerid", defaultValue: false, info: "Send Remote-Party-ID header" },
                { name: "rpid_immediate", label: "RPID Immediate", type: "boolean", group: "callerid", defaultValue: false, info: "Send connected line updates immediately on unanswered calls" },
                { name: "trust_connected_line", label: "Trust Connected Line", type: "boolean", group: "callerid", defaultValue: true, info: "Accept connected line updates from this endpoint" },
                { name: "send_connected_line", label: "Send Connected Line", type: "boolean", group: "callerid", defaultValue: true, info: "Send connected line updates to this endpoint" },
                {
                    name: "connected_line_method", label: "Connected Line Method", type: "select", group: "callerid", defaultValue: "invite", options: [
                        { label: "INVITE", value: "invite" },
                        { label: "UPDATE", value: "update" }
                    ], info: "Method for sending connected line updates"
                },
                { name: "send_diversion", label: "Send Diversion", type: "boolean", group: "callerid", defaultValue: true, info: "Send Diversion header with diversion information" },

                // Call Features
                { name: "allow_transfer", label: "Allow Transfer", type: "boolean", group: "features", defaultValue: true, info: "Allow SIP REFER transfers" },
                { name: "allow_subscribe", label: "Allow Subscribe", type: "boolean", group: "features", defaultValue: true, info: "Allow endpoint to initiate subscriptions" },
                { name: "sub_min_expiry", label: "Subscription Min Expiry", type: "number", group: "features", defaultValue: 0, info: "Minimum subscription expiry time in seconds" },
                { name: "moh_suggest", label: "Music on Hold", type: "string", group: "features", defaultValue: "default", component: "sound-picker", info: "Music on hold class to suggest" },
                { name: "moh_passthrough", label: "MOH Passthrough", type: "boolean", group: "features", defaultValue: false, info: "Pass music on hold using SIP re-invites" },
                { name: "one_touch_recording", label: "One Touch Recording", type: "boolean", group: "features", defaultValue: false, info: "Enable one-touch call recording" },
                { name: "record_on_feature", label: "Record On Feature", type: "string", group: "features", defaultValue: "automixmon", dependsOn: { field: "one_touch_recording", value: true }, info: "Feature to enable recording" },
                { name: "record_off_feature", label: "Record Off Feature", type: "string", group: "features", defaultValue: "automixmon", dependsOn: { field: "one_touch_recording", value: true }, info: "Feature to disable recording" },
                {
                    name: "redirect_method", label: "Redirect Method", type: "select", group: "features", defaultValue: "user", options: [
                        { label: "User", value: "user" },
                        { label: "URI Core", value: "uri_core" },
                        { label: "URI PJSIP", value: "uri_pjsip" }
                    ], info: "How to handle redirects from endpoint"
                },
                { name: "refer_blind_progress", label: "Refer Blind Progress", type: "boolean", group: "features", defaultValue: true, info: "Notify progress on blind transfers" },

                // SIP Timers
                {
                    name: "timers", label: "Session Timers", type: "select", group: "timers", defaultValue: "yes", options: [
                        { label: "Yes", value: "yes" },
                        { label: "No", value: "no" },
                        { label: "Required", value: "required" },
                        { label: "Always", value: "always" }
                    ], info: "Enable SIP session timers"
                },
                { name: "timers_sess_expires", label: "Session Expires", type: "number", group: "timers", defaultValue: 1800, info: "Maximum session timer expiration in seconds" },
                { name: "timers_min_se", label: "Min Session Expires", type: "number", group: "timers", defaultValue: 90, info: "Minimum session timer expiration in seconds" },
                {
                    name: "100rel", label: "100rel Support", type: "select", group: "timers", defaultValue: "yes", options: [
                        { label: "Yes", value: "yes" },
                        { label: "No", value: "no" },
                        { label: "Required", value: "required" }
                    ], info: "Support for RFC 3262 provisional ACK tags"
                },

                // T.38 Fax
                { name: "t38_udptl", label: "T.38 UDPTL", type: "boolean", group: "fax", defaultValue: false, info: "Enable T.38 fax support" },
                {
                    name: "t38_udptl_ec", label: "T.38 Error Correction", type: "select", group: "fax", defaultValue: "none", options: [
                        { label: "None", value: "none" },
                        { label: "FEC", value: "fec" },
                        { label: "Redundancy", value: "redundancy" }
                    ], dependsOn: { field: "t38_udptl", value: true }, info: "T.38 error correction method"
                },
                { name: "t38_udptl_maxdatagram", label: "T.38 Max Datagram", type: "number", group: "fax", defaultValue: 0, dependsOn: { field: "t38_udptl", value: true }, info: "Maximum T.38 datagram size" },
                { name: "fax_detect", label: "Fax Detect", type: "boolean", group: "fax", defaultValue: false, info: "Enable CNG tone detection" },
                { name: "fax_detect_timeout", label: "Fax Detect Timeout", type: "number", group: "fax", defaultValue: 0, dependsOn: { field: "fax_detect", value: true }, info: "Seconds before disabling fax detection (0 = never)" },

                // Advanced Options
                { name: "device_state_busy_at", label: "Device State Busy At", type: "number", group: "advanced", defaultValue: 0, info: "Number of in-use channels to return busy device state" },
                { name: "mailboxes", label: "Mailboxes", type: "string", group: "advanced", placeholder: "6001@default", description: "Mailboxes for MWI notifications", info: "Comma-separated list of mailboxes" },
                { name: "aggregate_mwi", label: "Aggregate MWI", type: "boolean", group: "advanced", defaultValue: true, info: "Aggregate MWI notifications" },
                { name: "mwi_from_user", label: "MWI From User", type: "string", group: "advanced", info: "Username in From header for MWI NOTIFY" },
                { name: "voicemail_extension", label: "Voicemail Extension", type: "string", group: "advanced", info: "Extension for voicemail in MWI Message-Account header" },
                { name: "from_user", label: "From User", type: "string", group: "advanced", info: "Username in From header for requests to endpoint" },
                { name: "from_domain", label: "From Domain", type: "string", group: "advanced", info: "Domain in From header for requests to endpoint" },
                { name: "outbound_proxy", label: "Outbound Proxy", type: "string", group: "advanced", placeholder: "sip:proxy.example.com", info: "Full SIP URI of outbound proxy" },
                { name: "contact_user", label: "Contact User", type: "string", group: "advanced", info: "Force Contact header user portion on outbound requests" },
                { name: "sdp_owner", label: "SDP Owner", type: "string", group: "advanced", defaultValue: "-", info: "Username for SDP origin (o=) line" },
                { name: "sdp_session", label: "SDP Session", type: "string", group: "advanced", defaultValue: "Asterisk", info: "Session name for SDP (s=) line" },
                { name: "rtp_engine", label: "RTP Engine", type: "string", group: "advanced", defaultValue: "asterisk", info: "RTP engine to use" },
                { name: "allow_overlap", label: "Allow Overlap Dialing", type: "boolean", group: "advanced", defaultValue: false, info: "Enable RFC 3578 overlap dialing" },
                { name: "webrtc", label: "WebRTC", type: "boolean", group: "advanced", defaultValue: false, info: "Enable WebRTC-specific settings (enables AVPF, ICE, etc.)" },
                { name: "stir_shaken", label: "STIR/SHAKEN", type: "boolean", group: "advanced", defaultValue: false, info: "Enable STIR/SHAKEN call authentication" },
                { name: "stir_shaken_profile", label: "STIR/SHAKEN Profile", type: "string", group: "advanced", dependsOn: { field: "stir_shaken", value: true }, info: "STIR/SHAKEN profile name from stir_shaken.conf" },
                { name: "identify_by", label: "Identify By", type: "string", group: "advanced", defaultValue: "username,ip", description: "Comma-separated identification methods", info: "Methods: username, auth_username, ip, header, request_uri" },
                {
                    name: "direct_media_method", label: "Direct Media Method", type: "select", group: "advanced", defaultValue: "invite", options: [
                        { label: "INVITE", value: "invite" },
                        { label: "UPDATE", value: "update" },
                        { label: "re-INVITE", value: "reinvite" }
                    ], info: "Method for direct media negotiation"
                },
                {
                    name: "direct_media_glare_mitigation", label: "Direct Media Glare Mitigation", type: "select", group: "advanced", defaultValue: "none", options: [
                        { label: "None", value: "none" },
                        { label: "Outgoing", value: "outgoing" },
                        { label: "Incoming", value: "incoming" }
                    ], info: "Mitigation for direct media re-INVITE glare"
                },
                { name: "inband_progress", label: "Inband Progress", type: "boolean", group: "advanced", defaultValue: false, info: "Indicate ringing using inband progress" },
                { name: "call_group", label: "Call Group", type: "string", group: "advanced", info: "Numeric pickup groups for this channel" },
                { name: "pickup_group", label: "Pickup Group", type: "string", group: "advanced", info: "Numeric pickup groups this channel can pickup" },
                { name: "named_call_group", label: "Named Call Group", type: "string", group: "advanced", info: "Named pickup groups for this channel" },
                { name: "named_pickup_group", label: "Named Pickup Group", type: "string", group: "advanced", info: "Named pickup groups this channel can pickup" },
                { name: "tone_zone", label: "Tone Zone", type: "string", group: "advanced", placeholder: "us", info: "Country's indication tones to use" },
                { name: "language", label: "Language", type: "string", group: "advanced", placeholder: "en", info: "Default language for channels" },
                { name: "set_var", label: "Channel Variables", type: "string", group: "advanced", multiValue: true, placeholder: "VAR=value", description: "Variables to set on channels", info: "Format: VARIABLE=value" },
            ]
        },
        {
            type: "auth",
            label: "Authentication",
            description: "SIP Authentication credentials for inbound/outbound authentication",
            icon: "key",
            fields: [
                {
                    name: "auth_type", label: "Auth Type", type: "select", required: true, defaultValue: "userpass", options: [
                        { label: "User/Password", value: "userpass" },
                        { label: "MD5", value: "md5" },
                        { label: "Google OAuth", value: "google_oauth" }
                    ], info: "Authentication mechanism to use"
                },
                { name: "username", label: "Username", type: "string", required: true, info: "Username for authentication" },
                { name: "password", label: "Password", type: "string", required: true, info: "Plain text password (will be hashed)" },
                { name: "realm", label: "Realm", type: "string", placeholder: "asterisk", description: "Authentication realm", info: "Leave blank or use '*' for outbound auth to auto-match server's realm" },
                { name: "md5_cred", label: "MD5 Credential", type: "string", deprecated: true, info: "Pre-computed MD5 hash (deprecated, use password_digest)" },
                { name: "nonce_lifetime", label: "Nonce Lifetime", type: "number", defaultValue: 32, info: "Lifetime of nonce in seconds" },
            ]
        },
        {
            type: "aor",
            label: "Address of Record (AOR)",
            description: "Contact information and registration settings for endpoints",
            icon: "map-pin",
            groups: [
                { name: "contacts", label: "Contact Management", description: "Static and dynamic contact configuration" },
                { name: "qualify", label: "Qualify/OPTIONS", description: "Endpoint reachability checking" },
                { name: "expiration", label: "Registration Expiration", description: "Contact expiration settings" },
            ],
            fields: [
                // Contact Management
                { name: "contact", label: "Static Contacts", type: "string", group: "contacts", multiValue: true, placeholder: "sip:192.168.1.100:5060", description: "Permanent contact URIs", info: "Static SIP URIs for this AOR" },
                { name: "max_contacts", label: "Max Contacts", type: "number", group: "contacts", defaultValue: 1, validation: { min: 0 }, info: "Maximum dynamic contacts allowed (0 = unlimited)" },
                { name: "remove_existing", label: "Remove Existing", type: "boolean", group: "contacts", defaultValue: false, info: "Remove existing contacts when max_contacts is exceeded" },
                { name: "remove_unavailable", label: "Remove Unavailable", type: "boolean", group: "contacts", defaultValue: false, info: "Prioritize removal of unavailable contacts" },

                // Qualify/OPTIONS
                { name: "qualify_frequency", label: "Qualify Frequency", type: "number", group: "qualify", defaultValue: 0, info: "Interval in seconds for OPTIONS requests (0 = disabled)" },
                { name: "qualify_timeout", label: "Qualify Timeout", type: "number", group: "qualify", defaultValue: 3.0, info: "Timeout for OPTIONS requests in seconds" },
                { name: "qualify_2xx_only", label: "Qualify 2XX Only", type: "boolean", group: "qualify", defaultValue: false, info: "Only qualify if OPTIONS returns 2XX response" },
                { name: "authenticate_qualify", label: "Authenticate Qualify", type: "boolean", group: "qualify", defaultValue: false, info: "Authenticate OPTIONS requests if challenged" },

                // Expiration
                { name: "default_expiration", label: "Default Expiration", type: "number", group: "expiration", defaultValue: 3600, info: "Default contact expiration in seconds" },
                { name: "minimum_expiration", label: "Minimum Expiration", type: "number", group: "expiration", defaultValue: 60, info: "Minimum allowed expiration in seconds" },
                { name: "maximum_expiration", label: "Maximum Expiration", type: "number", group: "expiration", defaultValue: 7200, info: "Maximum allowed expiration in seconds" },

                // Mailbox
                { name: "mailboxes", label: "Mailboxes", type: "string", placeholder: "6001@default", description: "Mailboxes for MWI subscriptions", info: "Comma-separated list of mailboxes" },
                { name: "voicemail_extension", label: "Voicemail Extension", type: "string", info: "Extension for voicemail in MWI NOTIFY" },
                { name: "outbound_proxy", label: "Outbound Proxy", type: "string", placeholder: "sip:proxy.example.com", info: "Proxy for OPTIONS requests" },
            ]
        },
        {
            type: "transport",
            label: "Transport",
            description: "SIP transport layer configuration (UDP, TCP, TLS, WebSocket)",
            icon: "network",
            groups: [
                { name: "basic", label: "Basic Settings", description: "Protocol and binding configuration" },
                { name: "nat", label: "NAT Settings", description: "External address configuration" },
                { name: "tls", label: "TLS Configuration", description: "TLS/DTLS security settings", collapsed: true },
                { name: "tcp", label: "TCP Keepalive", description: "TCP connection keepalive", collapsed: true },
            ],
            fields: [
                // Basic Settings
                {
                    name: "protocol", label: "Protocol", type: "select", group: "basic", required: true, defaultValue: "udp", options: [
                        { label: "UDP", value: "udp" },
                        { label: "TCP", value: "tcp" },
                        { label: "TLS", value: "tls" },
                        { label: "WebSocket (WS)", value: "ws" },
                        { label: "Secure WebSocket (WSS)", value: "wss" },
                        { label: "Flow", value: "flow" }
                    ], info: "Transport protocol to use"
                },
                { name: "bind", label: "Bind Address", type: "string", group: "basic", required: true, defaultValue: "0.0.0.0:5060", placeholder: "0.0.0.0:5060", info: "IP address and port to bind to" },
                { name: "tos", label: "Type of Service", type: "number", group: "basic", defaultValue: 0, validation: { min: 0, max: 255 }, info: "TOS bits for signaling packets" },
                { name: "cos", label: "Class of Service", type: "number", group: "basic", defaultValue: 0, validation: { min: 0, max: 7 }, info: "802.1p priority for signaling" },
                { name: "allow_reload", label: "Allow Reload", type: "boolean", group: "basic", defaultValue: false, info: "Allow this transport to be reloaded" },
                { name: "symmetric_transport", label: "Symmetric Transport", type: "boolean", group: "basic", defaultValue: false, info: "Save and reuse transport for outbound requests" },

                // NAT Settings
                { name: "local_net", label: "Local Network", type: "string", group: "nat", multiValue: true, placeholder: "192.168.1.0/24", description: "Networks considered local", info: "CIDR notation for local networks" },
                { name: "external_media_address", label: "External Media Address", type: "string", group: "nat", placeholder: "203.0.113.1", info: "External IP for RTP" },
                { name: "external_signaling_address", label: "External Signaling Address", type: "string", group: "nat", placeholder: "203.0.113.1", info: "External IP for SIP signaling" },
                { name: "external_signaling_port", label: "External Signaling Port", type: "number", group: "nat", defaultValue: 0, info: "External port for SIP signaling" },

                // TLS Configuration
                { name: "cert_file", label: "Certificate File", type: "string", group: "tls", dependsOn: { field: "protocol", value: "tls" }, placeholder: "/etc/asterisk/keys/asterisk.pem", info: "Path to TLS certificate file" },
                { name: "priv_key_file", label: "Private Key File", type: "string", group: "tls", dependsOn: { field: "protocol", value: "tls" }, placeholder: "/etc/asterisk/keys/asterisk.key", info: "Path to TLS private key file" },
                { name: "ca_list_file", label: "CA List File", type: "string", group: "tls", dependsOn: { field: "protocol", value: "tls" }, placeholder: "/etc/asterisk/keys/ca.crt", info: "File containing CA certificates" },
                { name: "ca_list_path", label: "CA List Path", type: "string", group: "tls", dependsOn: { field: "protocol", value: "tls" }, placeholder: "/etc/asterisk/keys/", info: "Directory containing CA certificates" },
                { name: "cipher", label: "Cipher Suite", type: "string", group: "tls", dependsOn: { field: "protocol", value: "tls" }, placeholder: "ECDHE-RSA-AES256-GCM-SHA384", info: "OpenSSL cipher string" },
                {
                    name: "method", label: "TLS Method", type: "select", group: "tls", dependsOn: { field: "protocol", value: "tls" }, defaultValue: "tlsv1_2", options: [
                        { label: "TLS v1.2", value: "tlsv1_2" },
                        { label: "TLS v1.3", value: "tlsv1_3" },
                        { label: "SSL v3 (Insecure)", value: "sslv3" },
                        { label: "TLS v1", value: "tlsv1" }
                    ], info: "TLS protocol version"
                },
                { name: "verify_client", label: "Verify Client", type: "boolean", group: "tls", dependsOn: { field: "protocol", value: "tls" }, defaultValue: false, info: "Require client certificate verification" },
                { name: "verify_server", label: "Verify Server", type: "boolean", group: "tls", dependsOn: { field: "protocol", value: "tls" }, defaultValue: false, info: "Require server certificate verification" },
                { name: "require_client_cert", label: "Require Client Cert", type: "boolean", group: "tls", dependsOn: { field: "protocol", value: "tls" }, defaultValue: false, info: "Require client to present certificate" },
                { name: "allow_wildcard_certs", label: "Allow Wildcard Certs", type: "boolean", group: "tls", dependsOn: { field: "protocol", value: "tls" }, defaultValue: false, info: "Allow wildcard certificates" },

                // TCP Keepalive
                { name: "tcp_keepalive_enable", label: "TCP Keepalive Enable", type: "boolean", group: "tcp", dependsOn: { field: "protocol", value: "tcp" }, defaultValue: false, info: "Enable TCP keepalive probes" },
                { name: "tcp_keepalive_idle_time", label: "Keepalive Idle Time", type: "number", group: "tcp", dependsOn: { field: "tcp_keepalive_enable", value: true }, defaultValue: 30, info: "Seconds before sending first keepalive probe" },
                { name: "tcp_keepalive_interval_time", label: "Keepalive Interval", type: "number", group: "tcp", dependsOn: { field: "tcp_keepalive_enable", value: true }, defaultValue: 10, info: "Seconds between keepalive probes" },
                { name: "tcp_keepalive_probe_count", label: "Keepalive Probe Count", type: "number", group: "tcp", dependsOn: { field: "tcp_keepalive_enable", value: true }, defaultValue: 5, info: "Number of failed probes before dropping connection" },
                { name: "websocket_write_timeout", label: "WebSocket Write Timeout", type: "number", dependsOn: { field: "protocol", value: "wss" }, defaultValue: 100, info: "WebSocket write timeout in milliseconds" },
            ]
        },
        {
            type: "registration",
            label: "Outbound Registration",
            description: "Register to external SIP servers/trunks",
            icon: "log-in",
            fields: [
                { name: "server_uri", label: "Server URI", type: "string", required: true, placeholder: "sip:sip.provider.com", info: "SIP URI of registration server" },
                { name: "client_uri", label: "Client URI", type: "string", required: true, placeholder: "sip:username@sip.provider.com", info: "SIP URI to register as" },
                { name: "outbound_auth", label: "Outbound Auth", type: "string", required: true, info: "Auth section for registration credentials" },
                { name: "contact_user", label: "Contact User", type: "string", placeholder: "username", info: "User portion of Contact header" },
                { name: "transport", label: "Transport", type: "string", defaultValue: "transport-udp", info: "Transport to use for registration" },
                { name: "expiration", label: "Expiration", type: "number", defaultValue: 3600, info: "Registration expiration in seconds" },
                { name: "retry_interval", label: "Retry Interval", type: "number", defaultValue: 60, info: "Retry interval on failure in seconds" },
                { name: "forbidden_retry_interval", label: "Forbidden Retry Interval", type: "number", defaultValue: 0, info: "Retry interval for 403 responses (0 = use retry_interval)" },
                { name: "fatal_retry_interval", label: "Fatal Retry Interval", type: "number", defaultValue: 0, info: "Retry interval for fatal responses (0 = use retry_interval)" },
                { name: "max_retries", label: "Max Retries", type: "number", defaultValue: 10, info: "Maximum registration attempts" },
                { name: "auth_rejection_permanent", label: "Auth Rejection Permanent", type: "boolean", defaultValue: true, info: "Treat auth failures as permanent" },
                { name: "line", label: "Line Support", type: "boolean", defaultValue: false, info: "Add line parameter to Contact header" },
                { name: "endpoint", label: "Associated Endpoint", type: "string", dependsOn: { field: "line", value: true }, info: "Endpoint for incoming calls on this registration" },
                { name: "outbound_proxy", label: "Outbound Proxy", type: "string", placeholder: "sip:proxy.example.com", info: "Proxy for registration requests" },
            ]
        },
        {
            type: "identify",
            label: "Endpoint Identification",
            description: "Map IP addresses or SIP headers to endpoints",
            icon: "fingerprint",
            fields: [
                { name: "endpoint", label: "Endpoint", type: "string", required: true, info: "Endpoint to identify" },
                { name: "match", label: "IP/Host Matches", type: "string", multiValue: true, placeholder: "192.168.1.100", description: "IP addresses or hostnames to match", info: "Can be IP, CIDR, or hostname" },
                { name: "match_header", label: "Header Match", type: "string", placeholder: "X-Custom-Header: value", description: "SIP header and value to match", info: "Format: Header-Name: value" },
                { name: "srv_lookups", label: "SRV Lookups", type: "boolean", defaultValue: true, info: "Perform SRV lookups for hostnames" },
            ]
        }
    ]
};
