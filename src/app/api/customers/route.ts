import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name } = body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { error: "名前は必須です" },
        { status: 400 }
      );
    }

    const owner = await prisma.owner.create({
      data: {
        name: name.trim(),
        phone: body.phone ?? null,
        email: body.email ?? null,
        lineId: body.lineId ?? null,
        instagramId: body.instagramId ?? null,
        instagramUrl: body.instagramUrl ?? null,
        address: body.address ?? null,
        notes: body.notes ?? null,
        isAmbassador: Boolean(body.isAmbassador),
        ambassadorSince: body.ambassadorSince
          ? new Date(body.ambassadorSince)
          : null,
      },
    });

    return NextResponse.json(owner, { status: 201 });
  } catch (error) {
    console.error("[POST /api/customers] Error:", error);
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
