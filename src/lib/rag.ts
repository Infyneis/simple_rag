import { generateEmbedding } from "./embeddings";
import { searchSimilar, DocumentChunk } from "./qdrant";
import { chatStream } from "./ollama";

const TOP_K = 5;

export interface RAGContext {
  chunks: DocumentChunk[];
  query: string;
}

export async function retrieveContext(query: string): Promise<RAGContext> {
  const queryEmbedding = await generateEmbedding(query);
  const chunks = await searchSimilar(queryEmbedding, TOP_K);
  return { chunks, query };
}

function buildPrompt(context: RAGContext): string {
  if (context.chunks.length === 0) {
    return `You are a helpful assistant. The user has asked a question but no relevant documents have been uploaded yet.
Please let them know they should upload some documents first, and then try to help with their question if possible.

User question: ${context.query}`;
  }

  const contextText = context.chunks
    .map(
      (chunk, i) =>
        `[Source ${i + 1}: ${chunk.documentName}]\n${chunk.content}`
    )
    .join("\n\n---\n\n");

  return `You are a helpful assistant that answers questions based on the provided context.
Use the following pieces of context to answer the user's question.
If you don't know the answer based on the context, say so - don't make up information.
Always cite which source(s) you used when answering.

Context:
${contextText}

---

User question: ${context.query}

Please provide a helpful and accurate answer based on the context above.`;
}

export async function* ragQuery(
  query: string,
  chatHistory: { role: "user" | "assistant"; content: string }[] = []
): AsyncGenerator<string> {
  const context = await retrieveContext(query);
  const systemPrompt = buildPrompt(context);

  const messages: { role: "user" | "assistant" | "system"; content: string }[] = [
    { role: "system", content: systemPrompt },
    ...chatHistory,
    { role: "user", content: query },
  ];

  const stream = await chatStream(messages);

  for await (const chunk of stream) {
    if (chunk.message?.content) {
      yield chunk.message.content;
    }
  }
}
