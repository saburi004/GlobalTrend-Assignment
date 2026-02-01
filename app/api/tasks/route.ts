import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/db";
import Task from "@/models/Task";
import { z } from "zod";

const taskSchema = z.object({
    title: z.string().min(1, "Title is required").max(100),
    description: z.string().max(500).optional(),
    status: z.enum(["pending", "in-progress", "completed"]).optional(),
    dueDate: z.string().optional().nullable(), // Allow string date
});

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();

        const { searchParams } = new URL(req.url);
        const status = searchParams.get("status");

        const query: any = { userId: (session.user as any).id };
        if (status && status !== "all") {
            query.status = status;
        }

        const tasks = await Task.find(query).sort({ createdAt: -1 });

        return NextResponse.json(tasks);
    } catch (error) {
        console.error("Fetch Tasks Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        const parseResult = taskSchema.safeParse(body);
        if (!parseResult.success) {
            return NextResponse.json(
                { error: parseResult.error.issues[0].message },
                { status: 400 }
            );
        }

        await connectDB();

        const task = await Task.create({
            ...parseResult.data,
            userId: (session.user as any).id,
        });

        return NextResponse.json(task, { status: 201 });
    } catch (error) {
        console.error("Create Task Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
