import { z } from "zod";
import { TaskManager } from "../task/taskManager.js";
import { ToolResultWithNextSteps } from "../core/types.js";
export declare const ProposeDiffSchema: {
    filePath: z.ZodString;
    diffContent: z.ZodString;
    originalHash: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
};
declare const proposeDiffSchemaObject: z.ZodObject<{
    filePath: z.ZodString;
    diffContent: z.ZodString;
    originalHash: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ProposeDiffParams = z.infer<typeof proposeDiffSchemaObject>;
export declare function proposeDiffHandler(taskManager: TaskManager, params: ProposeDiffParams): Promise<ToolResultWithNextSteps>;
export {};
