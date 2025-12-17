import { ollama, EMBEDDING_MODEL } from "./ollama";

// Will be detected dynamically
let detectedDimensions: number | null = null;

export const EMBEDDING_DIMENSIONS = 768; // nomic-embed-text default dimensions

export async function getEmbeddingDimensions(): Promise<number> {
  if (detectedDimensions) {
    return detectedDimensions;
  }
  // Generate a test embedding to detect dimensions
  const response = await ollama.embed({
    model: EMBEDDING_MODEL,
    input: "test",
  });
  detectedDimensions = response.embeddings[0].length;
  console.log(`Detected embedding dimensions: ${detectedDimensions}`);
  return detectedDimensions;
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await ollama.embed({
    model: EMBEDDING_MODEL,
    input: text,
  });
  return response.embeddings[0];
}

export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const response = await ollama.embed({
    model: EMBEDDING_MODEL,
    input: texts,
  });
  return response.embeddings;
}
