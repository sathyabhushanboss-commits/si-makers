import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// CREATE OUTFIT
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const outfit =
      await prisma.outfit.create({
        data: {
          title: body.title,
          description:
            body.description,
          price: body.price,
          collection:
            body.collection,
          imageUrl:
            body.imageUrl,
        },
      });

    return NextResponse.json({
      success: true,
      outfit,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}

// GET OUTFITS
export async function GET() {
  try {
    const outfits =
      await prisma.outfit.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      total: outfits.length,
      data: outfits,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}