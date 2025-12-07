import { ConfigModuleSchema } from "@/lib/schema-types";

export const mohSchema: ConfigModuleSchema = {
    filename: 'musiconhold',
    title: 'Music on Hold',
    description: 'Configure music on hold classes',
    sections: [
        {
            type: 'class',
            label: 'MOH Class',
            description: 'Music on hold class configuration',
            fields: [
                {
                    name: 'mode',
                    label: 'Mode',
                    type: 'select',
                    required: true,
                    defaultValue: 'files',
                    options: ['files', 'playlist', 'custom', 'quietmp3'],
                    info: 'How music on hold is played',
                    helpMarkdown: '**MOH Modes:**\n- `files` - Play audio files from a directory\n- `playlist` - Use a playlist file\n- `custom` - Run a custom application\n- `quietmp3` - Stream MP3 without transcoding',
                },
                {
                    name: 'directory',
                    label: 'Directory',
                    type: 'string',
                    required: true,
                    placeholder: '/var/lib/asterisk/moh/default',
                    info: 'Path to directory containing music files',
                    dependsOn: {
                        field: 'mode',
                        operator: 'equals',
                        value: 'files',
                    },
                },
                {
                    name: 'application',
                    label: 'Application',
                    type: 'string',
                    placeholder: '/usr/bin/mpg123 -q -r 8000 -f 8192 -b 0 -s --mono',
                    info: 'Custom application to run for music on hold',
                    dependsOn: {
                        field: 'mode',
                        operator: 'equals',
                        value: 'custom',
                    },
                },
                {
                    name: 'sort',
                    label: 'Sort',
                    type: 'select',
                    options: ['alpha', 'random'],
                    defaultValue: 'alpha',
                    info: 'How to order the music files',
                },
                {
                    name: 'format',
                    label: 'Format',
                    type: 'string',
                    defaultValue: 'wav',
                    placeholder: 'wav',
                    info: 'Audio format of the files',
                    example: 'wav, gsm, mp3',
                },
                {
                    name: 'digit',
                    label: 'Digit',
                    type: 'string',
                    placeholder: '#',
                    info: 'DTMF digit to allow caller to switch to next song',
                    validation: { pattern: '[0-9*#]' },
                },
                {
                    name: 'announcement',
                    label: 'Announcement',
                    type: 'string',
                    component: 'sound-picker',
                    info: 'Announcement to play periodically',
                },
                {
                    name: 'announcement_frequency',
                    label: 'Announcement Frequency (seconds)',
                    type: 'number',
                    defaultValue: 0,
                    validation: { min: 0, max: 3600 },
                    info: 'How often to play the announcement (0 = disabled)',
                    dependsOn: {
                        field: 'announcement',
                        operator: 'notEquals',
                        value: '',
                    },
                },
            ],
        }
    ],
};
