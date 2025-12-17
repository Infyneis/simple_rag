import { QdrantClient } from "@qdrant/js-client-rest";
import { getEmbeddingDimensions } from "./embeddings";

const QDRANT_HOST = process.env.QDRANT_HOST || "localhost";
const QDRANT_PORT = parseInt(process.env.QDRANT_PORT || "6333");

export const qdrant = new QdrantClient({
  host: QDRANT_HOST,
  port: QDRANT_PORT,
});

export const COLLECTION_NAME = "documents";

export interface DocumentChunk {
  id: string;
  documentId: string;
  documentName: string;
  content: string;
  chunkIndex: number;
}

export async function initializeCollection(): Promise<void> {
  const embeddingDimensions = await getEmbeddingDimensions();

  const collections = await qdrant.getCollections();
  const existingCollection = collections.collections.find(
    (c) => c.name === COLLECTION_NAME
  );

  if (existingCollection) {
    // Check if dimensions match, if not recreate
    const collectionInfo = await qdrant.getCollection(COLLECTION_NAME);
    const currentSize = typeof collectionInfo.config.params.vectors === 'object' && 'size' in collectionInfo.config.params.vectors
      ? collectionInfo.config.params.vectors.size
      : 0;

    if (currentSize !== embeddingDimensions) {
      console.log(`Dimension mismatch (${currentSize} vs ${embeddingDimensions}), recreating collection...`);
      await qdrant.deleteCollection(COLLECTION_NAME);
      await createCollection(embeddingDimensions);
    }
  } else {
    await createCollection(embeddingDimensions);
  }
}

async function createCollection(dimensions: number): Promise<void> {
  await qdrant.createCollection(COLLECTION_NAME, {
    vectors: {
      size: dimensions,
      distance: "Cosine",
    },
  });
  console.log(`Created collection: ${COLLECTION_NAME} with ${dimensions} dimensions`);
}

export async function upsertChunks(
  chunks: DocumentChunk[],
  embeddings: number[][]
): Promise<void> {
  const points = chunks.map((chunk, index) => ({
    id: chunk.id,
    vector: embeddings[index],
    payload: {
      documentId: chunk.documentId,
      documentName: chunk.documentName,
      content: chunk.content,
      chunkIndex: chunk.chunkIndex,
    },
  }));

  try {
    await qdrant.upsert(COLLECTION_NAME, {
      wait: true,
      points,
    });
  } catch (error) {
    console.error("Qdrant upsert error:", error);
    console.error("First embedding length:", embeddings[0]?.length);
    console.error("Number of points:", points.length);
    throw error;
  }
}

export async function searchSimilar(
  embedding: number[],
  limit: number = 5
): Promise<DocumentChunk[]> {
  const results = await qdrant.search(COLLECTION_NAME, {
    vector: embedding,
    limit,
    with_payload: true,
  });

  return results.map((result) => ({
    id: result.id as string,
    documentId: result.payload?.documentId as string,
    documentName: result.payload?.documentName as string,
    content: result.payload?.content as string,
    chunkIndex: result.payload?.chunkIndex as number,
  }));
}

export async function deleteByDocumentId(documentId: string): Promise<void> {
  await qdrant.delete(COLLECTION_NAME, {
    wait: true,
    filter: {
      must: [
        {
          key: "documentId",
          match: {
            value: documentId,
          },
        },
      ],
    },
  });
}

export async function getAllDocuments(): Promise<
  { documentId: string; documentName: string }[]
> {
  try {
    const result = await qdrant.scroll(COLLECTION_NAME, {
      limit: 1000,
      with_payload: true,
    });

    const documentMap = new Map<string, string>();
    for (const point of result.points) {
      const documentId = point.payload?.documentId as string;
      const documentName = point.payload?.documentName as string;
      if (documentId && !documentMap.has(documentId)) {
        documentMap.set(documentId, documentName);
      }
    }

    return Array.from(documentMap.entries()).map(([documentId, documentName]) => ({
      documentId,
      documentName,
    }));
  } catch {
    return [];
  }
}
