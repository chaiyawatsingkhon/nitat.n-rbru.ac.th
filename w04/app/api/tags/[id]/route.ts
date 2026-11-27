import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";
import type { ApiResponse, UpdateTagsBody, Tags } from "@/types/tags";

type UserRow = Tags & RowDataPacket;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<Tags[]>> {
  const { id } = await params;
  const tags = await query<UserRow[]>({
    query: "SELECT * FROM tags WHERE id = ?",
    values: [id],
  });
  return NextResponse.json(tags, { status: 200 });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;
  const { tag_name }: UpdateTagsBody = await request.json();
  const result = await query<ResultSetHeader>({
    query: "UPDATE tags SET tag_name = ? WHERE id = ?",
    values: [tag_name, id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      tag: { id: Number(id), tag_name },
    },
    { status: success ? 200 : 404 }
  );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse>> {
  const { id } = await params;
  const result = await query<ResultSetHeader>({
    query: "DELETE FROM tags WHERE id = ?",
    values: [id],
  });

  const success = result.affectedRows > 0;
  return NextResponse.json(
    {
      message: success ? "success" : "error",
      status: success ? 200 : 404,
      tag: { id: Number(id) },
    },
    { status: success ? 200 : 404 }
  );
}