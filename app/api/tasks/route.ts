import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const tasks = await db
      .collection("tasks")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const reflection = await db.collection("task_settings").findOne({
      type: "daily_reflection",
    });

    return NextResponse.json({
      tasks,
      reflection: reflection?.reflection || "",
    });
  } catch (error) {
    console.error("GET /api/tasks error:", error);

    return NextResponse.json(
      { message: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const task = {
      title: body.title || "",
      category: body.category || "Study",
      targetType: body.targetType || "daily",
      difficulty: body.difficulty || "easy",
      priority: body.priority || "medium",
      status: body.status || "not-started",
      xp: Number(body.xp) || 10,
      progress: Number(body.progress) || 0,
      dueDate: body.dueDate || "",
      notes: body.notes || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection("tasks").insertOne(task);

    return NextResponse.json({
      success: true,
      task,
    });
  } catch (error) {
    console.error("POST /api/tasks error:", error);

    return NextResponse.json(
      { message: "Failed to create task" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    if (body.type === "daily_reflection") {
      await db.collection("task_settings").updateOne(
        { type: "daily_reflection" },
        {
          $set: {
            type: "daily_reflection",
            reflection: body.reflection || "",
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        { upsert: true }
      );

      return NextResponse.json({ success: true });
    }

    if (!body._id) {
      return NextResponse.json({ message: "Missing task id" }, { status: 400 });
    }

    await db.collection("tasks").updateOne(
      { _id: new ObjectId(body._id) },
      {
        $set: {
          title: body.title || "",
          category: body.category || "Study",
          targetType: body.targetType || "daily",
          difficulty: body.difficulty || "easy",
          priority: body.priority || "medium",
          status: body.status || "not-started",
          xp: Number(body.xp) || 10,
          progress: Number(body.progress) || 0,
          dueDate: body.dueDate || "",
          notes: body.notes || "",
          updatedAt: new Date(),
        },
      }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/tasks error:", error);

    return NextResponse.json(
      { message: "Failed to update task" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Missing id" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("tasks").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/tasks error:", error);

    return NextResponse.json(
      { message: "Failed to delete task" },
      { status: 500 }
    );
  }
}