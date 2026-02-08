import { z } from "zod";
import { TaskManager } from "../task/taskManager.js";
import { ToolResultWithNextSteps } from "../core/types.js";
export declare const CreateTaskSchema: {
    title: z.ZodString;
    description: z.ZodString;
    additionalContext: z.ZodOptional<z.ZodString>;
};
declare const createTaskSchemaObject: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    additionalContext: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreateTaskParams = z.infer<typeof createTaskSchemaObject>;
export declare function createTaskHandler(taskManager: TaskManager, params: CreateTaskParams): Promise<ToolResultWithNextSteps>;
export {};
