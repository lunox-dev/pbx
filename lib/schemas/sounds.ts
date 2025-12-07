import { ConfigModuleSchema } from "@/lib/schema-types";

export const soundsSchema: ConfigModuleSchema = {
    filename: "sounds",
    title: "Sound Manager",
    sections: [
        {
            type: "file",
            label: "Sound File",
            description: "Define a sound file available on the system",
            fields: [
                {
                    name: "filename",
                    label: "Filename",
                    type: "string",
                    required: true,
                    placeholder: "custom/welcome-message",
                    info: "Relative path to the sound file (without extension)",
                    example: "en/welcome"
                },
                {
                    name: "description",
                    label: "Description",
                    type: "string",
                    placeholder: "Main welcome greeting",
                    info: "Internal note about this sound file"
                },
            ]
        }
    ]
};
