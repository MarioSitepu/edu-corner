import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifyAdminRequest } from "@/lib/admin-auth";

const responseHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: responseHeaders,
  });
}

// DELETE - Hapus data berdasarkan ID (khusus admin terautentikasi)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await verifyAdminRequest(request);
  if (!auth.authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401, headers: responseHeaders }
    );
  }

  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam, 10);

    if (Number.isNaN(id)) {
      return NextResponse.json(
        { success: false, error: "ID tidak valid" },
        { status: 400, headers: responseHeaders }
      );
    }

    await sql`
      DELETE FROM edu_corner WHERE id = ${id}
    `;

    return NextResponse.json(
      { success: true, message: "Data berhasil dihapus" },
      { status: 200, headers: responseHeaders }
    );
  } catch (error) {
    console.error("Error deleting data:", error);
    return NextResponse.json(
      { success: false, error: "Gagal menghapus data" },
      { status: 500, headers: responseHeaders }
    );
  }
}
