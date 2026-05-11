import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const habits = await db
      .collection("habits")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(habits);
  } catch (error) {
    console.error("GET /api/habits error:", error);

    return NextResponse.json(
      { message: "Failed to fetch habits" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const habit = {
      name: body.name || "",
      goal: Number(body.goal) || 30,
      doneDates: Array.isArray(body.doneDates) ? body.doneDates : [],
      startDate: body.startDate || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection("habits").insertOne(habit);

    return NextResponse.json({ success: true, habit });
  } catch (error) {
    console.error("POST /api/habits error:", error);

    return NextResponse.json(
      { message: "Failed to save habit" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    if (!body._id) {
      return NextResponse.json({ message: "Missing habit id" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("habits").updateOne(
      { _id: new ObjectId(body._id) },
      {
        $set: {
          name: body.name || "",
          goal: Number(body.goal) || 30,
          doneDates: Array.isArray(body.doneDates) ? body.doneDates : [],
          startDate: body.startDate || "",
          updatedAt: new Date(),
        },
      }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/habits error:", error);

    return NextResponse.json(
      { message: "Failed to update habit" },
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

    await db.collection("habits").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/habits error:", error);

    return NextResponse.json(
      { message: "Failed to delete habit" },
      { status: 500 }
    );
  }
}