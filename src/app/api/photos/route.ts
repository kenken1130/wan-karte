import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const ownerId = formData.get("ownerId") as string | null;
    const petId = formData.get("petId") as string | null;
    const purchaseId = formData.get("purchaseId") as string | null;
    const caption = formData.get("caption") as string | null;

    if (!file) {
      return NextResponse.json({ error: "ファイルが必要です" }, { status: 400 });
    }

    if (!ownerId) {
      return NextResponse.json(
        { error: "顧客IDが必要です" },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "画像ファイル（JPEG, PNG, WebP, GIF）のみアップロードできます" },
        { status: 400 }
      );
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "ファイルサイズは10MB以下にしてください" },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name) || ".jpg";
    const filename = `${randomUUID()}${ext}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadsDir, { recursive: true });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(path.join(uploadsDir, filename), buffer);

    const photo = await prisma.photo.create({
      data: {
        ownerId: parseInt(ownerId, 10),
        petId: petId ? parseInt(petId, 10) : null,
        purchaseId: purchaseId ? parseInt(purchaseId, 10) : null,
        url: `/uploads/${filename}`,
        caption: caption || null,
      },
      include: {
        pet: true,
        purchase: true,
      },
    });

    return NextResponse.json(photo, { status: 201 });
  } catch (error) {
    console.error("[POST /api/photos] Error:", error);
    return NextResponse.json(
      { error: "アップロードに失敗しました" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const ownerId = searchParams.get("ownerId");
    const limit = searchParams.get("limit");

    const where = ownerId ? { ownerId: parseInt(ownerId, 10) } : {};

    const photos = await prisma.photo.findMany({
      where,
      orderBy: { uploadedAt: "desc" },
      take: limit ? parseInt(limit, 10) : undefined,
      include: {
        owner: true,
        pet: true,
        purchase: true,
      },
    });

    return NextResponse.json(photos);
  } catch (error) {
    console.error("[GET /api/photos] Error:", error);
    return NextResponse.json(
      { error: "写真の取得に失敗しました" },
      { status: 500 }
    );
  }
}
