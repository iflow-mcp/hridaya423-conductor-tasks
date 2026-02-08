import { z } from "zod";
import { TaskManager } from "../task/taskManager.js";
import { ToolResultWithNextSteps } from "../core/types.js";
export declare const UpdateTaskSchema: {
    id: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        medium: "medium";
        low: "low";
        backlog: "backlog";
    }>>;
    status: z.ZodOptional<z.ZodEnum<{
        backlog: "backlog";
        todo: "todo";
        in_progress: "in_progress";
        review: "review";
        done: "done";
        blocked: "blocked";
    }>>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    complexity: z.ZodOptional<z.ZodNumber>;
};
export declare function updateTaskHandler(taskManager: TaskManager, params: z.infer<z.ZodObject<typeof UpdateTaskSchema>>): Promise<ToolResultWithNextSteps>;
