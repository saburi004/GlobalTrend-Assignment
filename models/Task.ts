import mongoose, { Schema, Model, Document } from "mongoose";

export interface ITask extends Document {
    title: string;
    description?: string;
    status: "pending" | "in-progress" | "completed";
    userId: mongoose.Types.ObjectId;
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const TaskSchema: Schema<ITask> = new Schema(
    {
        title: {
            type: String,
            required: [true, "Please provide a task title"],
            trim: true,
            maxlength: [100, "Title cannot be more than 100 characters"],
        },
        description: {
            type: String,
            maxlength: [500, "Description cannot be more than 500 characters"],
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "completed"],
            default: "pending",
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        dueDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// Indexing for performance
TaskSchema.index({ userId: 1 });
TaskSchema.index({ status: 1 });

const Task: Model<ITask> =
    mongoose.models.Task || mongoose.model<ITask>("Task", TaskSchema);

export default Task;
