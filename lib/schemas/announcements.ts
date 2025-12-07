import { ConfigModuleSchema } from "@/lib/schema-types";

export const announcementsSchema: ConfigModuleSchema = {
    filename: 'announcements',
    title: 'Announcements',
    description: 'Play pre-recorded messages before routing calls',
    sections: [
        {
            type: 'announcement',
            label: 'Announcement',
            description: 'Play a message and route to destination',
            fields: [
                {
                    name: 'sound',
                    label: 'Sound File',
                    type: 'string',
                    required: true,
                    component: 'sound-picker',
                    info: 'Sound file to play as the announcement',
                    example: 'custom/welcome-message',
                },
                {
                    name: 'repeat',
                    label: 'Repeat Count',
                    type: 'number',
                    defaultValue: 1,
                    validation: { min: 1, max: 10 },
                    info: 'Number of times to repeat the announcement',
                },
                {
                    name: 'allow_skip',
                    label: 'Allow Skip',
                    type: 'boolean',
                    defaultValue: false,
                    info: 'Allow callers to skip the announcement by pressing any key',
                },
                {
                    name: 'return_to_ivr',
                    label: 'Return to IVR',
                    type: 'boolean',
                    defaultValue: false,
                    info: 'Return to IVR menu after announcement',
                },
                {
                    name: 'destination',
                    label: 'After Announcement',
                    type: 'string',
                    component: 'destination-picker',
                    info: 'Where to route the call after playing the announcement',
                    placeholder: 'ext-queues,5007,1',
                },
            ],
        }
    ],
};
