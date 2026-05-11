import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const transactions = await db
      .collection("finance_transactions")
      .find({})
      .sort({ date: -1, createdAt: -1 })
      .toArray();

    const settings = await db.collection("finance_settings").findOne({
      type: "finance_settings",
    });

    return NextResponse.json({
      transactions,
      monthlyBudget: settings?.monthlyBudget || "0",
    });
  } catch (error) {
    console.error("GET /api/finance error:", error);

    return NextResponse.json(
      { message: "Failed to fetch finance data" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const transaction = {
      title: body.title || "",
      amount: Number(body.amount) || 0,
      type: body.type === "income" ? "income" : "expense",
      category: body.category || "Other",
      date: body.date || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection("finance_transactions").insertOne(transaction);

    return NextResponse.json({
      success: true,
      transaction,
    });
  } catch (error) {
    console.error("POST /api/finance error:", error);

    return NextResponse.json(
      { message: "Failed to save transaction" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("finance_settings").updateOne(
      { type: "finance_settings" },
      {
        $set: {
          type: "finance_settings",
          monthlyBudget: body.monthlyBudget || "0",
          updatedAt: new Date(),
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/finance error:", error);

    return NextResponse.json(
      { message: "Failed to update finance settings" },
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

    await db.collection("finance_transactions").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/finance error:", error);

    return NextResponse.json(
      { message: "Failed to delete transaction" },
      { status: 500 }
    );
  }
}