import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const logs = await db
      .collection("life_logs")
      .find({})
      .sort({ completedDate: -1, createdAt: -1 })
      .toArray();

    return NextResponse.json(logs);
  } catch (error) {
    console.error("GET /api/life-logs error:", error);

    return NextResponse.json(
      { message: "Failed to fetch life logs" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const log = {
      type: body.type || "book",
      title: body.title || "",
      subtitle: body.subtitle || "",
      review: body.review || "",
      rating: Number(body.rating) || 5,
      imageUrl: body.imageUrl || "",
      completedDate: body.completedDate || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection("life_logs").insertOne(log);

    return NextResponse.json({ success: true, log });
  } catch (error) {
    console.error("POST /api/life-logs error:", error);

    return NextResponse.json(
      { message: "Failed to save life log" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("life_logs").updateOne(
      { _id: new ObjectId(body._id) },
      {
        $set: {
          type: body.type || "book",
          title: body.title || "",
          subtitle: body.subtitle || "",
          review: body.review || "",
          rating: Number(body.rating) || 5,
          imageUrl: body.imageUrl || "",
          completedDate: body.completedDate || "",
          updatedAt: new Date(),
        },
      }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/life-logs error:", error);

    return NextResponse.json(
      { message: "Failed to update life log" },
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

    await db.collection("life_logs").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/life-logs error:", error);

    return NextResponse.json(
      { message: "Failed to delete life log" },
      { status: 500 }
    );
  }
}