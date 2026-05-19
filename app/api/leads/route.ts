import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      phone,
      whatsapp,
      email,
      collection,
    } = body;

    // SAVE TO DATABASE
    const lead = await prisma.lead.create({
      data: {
        name,
        phone,
        whatsapp,
        email,
        collection,
      },
    });

    console.log("NEW LEAD SAVED:", lead);

    return NextResponse.json({
      success: true,
      message: "Lead saved successfully",
      data: lead,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}