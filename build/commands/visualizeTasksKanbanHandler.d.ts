import { z } from "zod";
import { TaskManager } from "../task/taskManager.js";
import { ToolResultWithNextSteps } from "../core/types.js";
export declare const VisualizeTasksKanbanSchema: {
    priority: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        medium: "medium";
        low: "low";
        backlog: "backlog";
    }>>;
    tag: z.ZodOptional<z.ZodString>;
    compact: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    showPriority: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    showComplexity: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
};
export declare function visualizeTasksKanbanHandler(taskManager: TaskManager, params: z.infer<z.ZodObject<typeof VisualizeTasksKanbanSchema>>): Promise<ToolResultWithNextSteps>;
