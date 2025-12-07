import { ConfigModuleSchema } from "@/lib/schema-types";

export const timeConditionsSchema: ConfigModuleSchema = {
    filename: 'timeconditions',
    title: 'Time Conditions',
    description: 'Route calls based on time and date',
    sections: [
        {
            type: 'timecondition',
            label: 'Time Condition',
            description: 'Route calls based on time/date rules',
            fields: [
                {
                    name: 'time_group',
                    label: 'Time Group',
                    type: 'string',
                    required: true,
                    component: 'time-group-picker',
                    placeholder: '9:00-17:00,mon-fri,*,*',
                    info: 'Time specification (format: hours,days,day-of-month,month)',
                    example: '9:00-17:00,mon-fri,*,*',
                    description: 'Define when this time condition should match',
                },
                {
                    name: 'match_destination',
                    label: 'Matching Time Destination',
                    type: 'string',
                    component: 'destination-picker',
                    required: true,
                    info: 'Where to route calls during matching times',
                    placeholder: 'ext-queues,5007,1',
                },
                {
                    name: 'nomatch_destination',
                    label: 'Non-Matching Time Destination',
                    type: 'string',
                    component: 'destination-picker',
                    required: true,
                    info: 'Where to route calls outside matching times',
                    placeholder: 'ext-local,*7000,1',
                },
                {
                    name: 'description',
                    label: 'Description',
                    type: 'string',
                    placeholder: 'Business Hours',
                    info: 'Description of this time condition',
                },
            ],
        }
    ],
};
