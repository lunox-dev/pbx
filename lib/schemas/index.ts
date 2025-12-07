import { ConfigModuleSchema } from "@/lib/schema-types";
import { pjsipSchema } from "./pjsip";
import { queuesSchema } from "./queues";
import { voicemailSchema } from "./voicemail";
import { managerSchema } from "./manager";
import { httpSchema } from "./http";
import { soundsSchema } from "./sounds";
import { ivrSchema } from "./ivr";
import { asteriskSchema } from "./asterisk";
import { announcementsSchema } from "./announcements";
import { timeConditionsSchema } from "./timeconditions";
import { ringGroupsSchema } from "./ringgroups";
import { mohSchema } from "./moh";
import { extensionsSchema } from "./extensions";

export const schemas: Record<string, ConfigModuleSchema> = {
    pjsip: pjsipSchema,
    extensions: extensionsSchema,
    queues: queuesSchema,
    voicemail: voicemailSchema,
    manager: managerSchema,
    http: httpSchema,
    sounds: soundsSchema,
    ivr: ivrSchema,
    asterisk: asteriskSchema,
    announcements: announcementsSchema,
    timeconditions: timeConditionsSchema,
    ringgroups: ringGroupsSchema,
    musiconhold: mohSchema,
};

export const getSchema = (type: string): ConfigModuleSchema | undefined => {
    return schemas[type];
};
