import { NextRequest, NextResponse } from "next/server";
import { processFile } from "@/lib/document-processor";
import { generateEmbeddings } from "@/lib/embeddings";
import {
  initializeCollection,
  upsertChunks,
  DocumentChunk,
} from "@/lib/qdrant";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    await initializeCollection();

    const results = [];

    for (const file of files) {
      try {
        const processed = await processFile(file);

        if (processed.chunks.length === 0) {
          results.push({
            fileName: file.name,
            success: false,
            error: "No content found in file",
          });
          continue;
        }

        console.log(`Generating embeddings for ${processed.chunks.length} chunks...`);
        const embeddings = await generateEmbeddings(processed.chunks);
        console.log(`Generated ${embeddings.length} embeddings, first dimension: ${embeddings[0]?.length}`);

        const chunks: DocumentChunk[] = processed.chunks.map(
          (content, index) => ({
            id: uuidv4(),
            documentId: processed.id,
            documentName: processed.name,
            content,
            chunkIndex: index,
          })
        );

        console.log(`Upserting ${chunks.length} chunks to Qdrant...`);
        await upsertChunks(chunks, embeddings);
        console.log(`Successfully upserted chunks for ${file.name}`);

        results.push({
          fileName: file.name,
          documentId: processed.id,
          chunksCount: chunks.length,
          success: true,
        });
      } catch (error) {
        console.error(`Error processing ${file.name}:`, error);
        let errorMessage = "Unknown error";
        if (error instanceof Error) {
          errorMessage = error.message;
          // Check for Qdrant-specific errors
          if ('status' in error) {
            errorMessage = `Qdrant error: ${error.message}`;
          }
        }
        results.push({
          fileName: file.name,
          success: false,
          error: errorMessage,
        });
      }
    }

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}
