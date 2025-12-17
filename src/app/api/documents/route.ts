import { NextRequest, NextResponse } from "next/server";
import {
  getAllDocuments,
  deleteByDocumentId,
  initializeCollection,
} from "@/lib/qdrant";

export async function GET() {
  try {
    await initializeCollection();
    const documents = await getAllDocuments();
    return NextResponse.json({ documents });
  } catch (error) {
    console.error("Get documents error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get documents" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const documentId = searchParams.get("id");

    if (!documentId) {
      return NextResponse.json(
        { error: "Document ID is required" },
        { status: 400 }
      );
    }

    await deleteByDocumentId(documentId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete document error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete document" },
      { status: 500 }
    );
  }
}
