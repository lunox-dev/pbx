import { ConfigModuleSchema } from "@/lib/schema-types";

export const ringGroupsSchema: ConfigModuleSchema = {
    filename: 'ringgroups',
    title: 'Ring Groups',
    description: 'Ring multiple extensions simultaneously or in sequence',
    sections: [
        {
            type: 'ringgroup',
            label: 'Ring Group',
            description: 'Ring multiple extensions with various strategies',
            fields: [
                {
                    name: 'extension_list',
                    label: 'Extension List',
                    type: 'string',
                    multiValue: true,
                    required: true,
                    placeholder: '7000',
                    info: 'List of extensions to ring',
                    description: 'Extensions that will be rung when this ring group is called',
                },
                {
                    name: 'strategy',
                    label: 'Ring Strategy',
                    type: 'select',
                    required: true,
                    defaultValue: 'ringall',
                    options: ['ringall', 'hunt', 'memoryhunt', 'firstavailable', 'firstnotonphone'],
                    info: 'How to ring the extensions',
                    helpMarkdown: '**Ring Strategies:**\n- `ringall` - Ring all extensions simultaneously\n- `hunt` - Ring extensions in order until one answers\n- `memoryhunt` - Like hunt, but remembers where it left off\n- `firstavailable` - Ring first available extension\n- `firstnotonphone` - Ring first extension not on a call',
                },
                {
                    name: 'ring_time',
                    label: 'Ring Time (seconds)',
                    type: 'number',
                    defaultValue: 20,
                    validation: { min: 5, max: 300 },
                    info: 'How long to ring before giving up',
                },
                {
                    name: 'cid_prefix',
                    label: 'CID Name Prefix',
                    type: 'string',
                    placeholder: 'RG:',
                    info: 'Prefix to add to caller ID name',
                    description: 'Helps identify calls coming from this ring group',
                },
                {
                    name: 'announcement',
                    label: 'Announcement',
                    type: 'string',
                    component: 'sound-picker',
                    info: 'Optional announcement to play before ringing',
                },
                {
                    name: 'destination',
                    label: 'Destination if No Answer',
                    type: 'string',
                    component: 'destination-picker',
                    info: 'Where to route the call if no one answers',
                    placeholder: 'ext-local,*7000,1',
                },
                {
                    name: 'confirm_calls',
                    label: 'Confirm Calls',
                    type: 'boolean',
                    defaultValue: false,
                    info: 'Require agents to press 1 to accept calls',
                    description: 'Useful for mobile phones to avoid voicemail pickup',
                },
                {
                    name: 'remote_announce',
                    label: 'Remote Announce',
                    type: 'string',
                    component: 'sound-picker',
                    info: 'Announcement to play to answering extension',
                    dependsOn: {
                        field: 'confirm_calls',
                        operator: 'equals',
                        value: true,
                    },
                },
                {
                    name: 'description',
                    label: 'Description',
                    type: 'string',
                    placeholder: 'Sales Team',
                    info: 'Description of this ring group',
                },
            ],
        }
    ],
};
