import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    // Request body se data nikalna
    const body = await req.json();
    const { name, price, category } = body;

    // 1. Validation: Check karein ke data missing to nahi
    if (!name || !price || !category) {
      return NextResponse.json(
        { error: "Name, price, aur category lazmi hain." },
        { status: 400 }
      );
    }

    // 2. Price ko number mein convert karein aur check karein
    const numericPrice = parseFloat(price);

    if (isNaN(numericPrice)) {
      return NextResponse.json(
        { error: "Price ek sahi number hona chahiye" },
        { status: 400 }
      );
    }

    // 3. Prisma Create Query
    const product = await prisma.product.create({
      data: {
        name: name,
        price: numericPrice,
        category: category,
      },
    });

    // 4. Success Response
    return NextResponse.json(
      { message: "Product successfully create ho gaya!", product },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 }
    );
  }
}