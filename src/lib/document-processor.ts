import { v4 as uuidv4 } from "uuid";
import pdf from "pdf-parse";

export interface ProcessedDocument {
  id: string;
  name: string;
  chunks: string[];
}

const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 50;

export function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let start = 0;

  // Clean the text
  const cleanedText = text
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  while (start < cleanedText.length) {
    let end = start + CHUNK_SIZE;

    // Try to end at a sentence boundary
    if (end < cleanedText.length) {
      const lastPeriod = cleanedText.lastIndexOf(".", end);
      const lastNewline = cleanedText.lastIndexOf("\n", end);
      const breakPoint = Math.max(lastPeriod, lastNewline);

      if (breakPoint > start + CHUNK_SIZE / 2) {
        end = breakPoint + 1;
      }
    }

    const chunk = cleanedText.slice(start, end).trim();
    if (chunk.length > 0) {
      chunks.push(chunk);
    }

    start = end - CHUNK_OVERLAP;
    if (start < 0) start = 0;
    if (end >= cleanedText.length) break;
  }

  return chunks;
}

export async function processTextFile(
  content: string,
  fileName: string
): Promise<ProcessedDocument> {
  const chunks = chunkText(content);
  return {
    id: uuidv4(),
    name: fileName,
    chunks,
  };
}

export async function processPdfFile(
  buffer: Buffer,
  fileName: string
): Promise<ProcessedDocument> {
  const data = await pdf(buffer);
  const chunks = chunkText(data.text);
  return {
    id: uuidv4(),
    name: fileName,
    chunks,
  };
}

export async function processFile(
  file: File
): Promise<ProcessedDocument> {
  const fileName = file.name;
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (extension === "pdf") {
    const buffer = Buffer.from(await file.arrayBuffer());
    return processPdfFile(buffer, fileName);
  } else if (["txt", "md", "markdown"].includes(extension || "")) {
    const content = await file.text();
    return processTextFile(content, fileName);
  } else {
    throw new Error(`Unsupported file type: ${extension}`);
  }
}
