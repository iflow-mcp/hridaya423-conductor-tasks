import { z } from "zod";
import { TaskManager } from "../task/taskManager.js";
export declare const ListTasksSchema: {
    status: z.ZodOptional<z.ZodEnum<{
        backlog: "backlog";
        todo: "todo";
        in_progress: "in_progress";
        review: "review";
        done: "done";
        blocked: "blocked";
    }>>;
    priority: z.ZodOptional<z.ZodEnum<{
        critical: "critical";
        high: "high";
        medium: "medium";
        low: "low";
        backlog: "backlog";
    }>>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    sortBy: z.ZodOptional<z.ZodEnum<{
        priority: "priority";
        createdAt: "createdAt";
        updatedAt: "updatedAt";
        complexity: "complexity";
        dueDate: "dueDate";
    }>>;
    sortDirection: z.ZodOptional<z.ZodEnum<{
        asc: "asc";
        desc: "desc";
    }>>;
};
export declare function listTasksHandler(taskManager: TaskManager, params: z.infer<z.ZodObject<typeof ListTasksSchema>>): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
