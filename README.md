<p align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/brain-circuit.svg" alt="Simple RAG" width="100" height="100" />
</p>

<h1 align="center">🧠 Simple RAG</h1>
<h3 align="center">Chat with your documents using local AI <code>#6/365 - Year Coding Challenge</code></h3>

<p align="center">
  <em>A Retrieval-Augmented Generation app powered by Ollama and Qdrant</em>
</p>

<p align="center">
  <a href="https://github.com/Infyneis">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/samy-djemili/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Ollama-Local_AI-white?style=flat-square&logo=ollama" alt="Ollama" />
  <img src="https://img.shields.io/badge/Qdrant-Vector_DB-DC382D?style=flat-square" alt="Qdrant" />
</p>

---

## ✨ Overview

A simple yet powerful **Retrieval-Augmented Generation (RAG)** application that lets you chat with your documents. Upload PDFs, text files, or markdown documents and ask questions about their content. Everything runs **locally** on your machine - no data leaves your computer.

<p align="center">
  <img src="https://img.shields.io/badge/🚀_Year_Coding_Challenge-Project_%236-10B981?style=for-the-badge" alt="Year Coding Challenge" />
  <img src="https://img.shields.io/badge/📅_Completed-December_17,_2024-6EE7B7?style=for-the-badge" alt="Completed" />
  <img src="https://img.shields.io/badge/🔒_Privacy-100%25_Local-8B5CF6?style=for-the-badge" alt="Local" />
</p>

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 📄 **Document Upload** | Drag & drop PDFs, text files, and markdown documents |
| 💬 **Streaming Chat** | Real-time streaming responses for a natural chat experience |
| 🔍 **Semantic Search** | Find relevant content using vector embeddings |
| 🦙 **Local LLM** | Powered by Ollama with llama3.2 - no API costs |
| 🗄️ **Vector Storage** | Qdrant for fast and accurate document retrieval |
| 📚 **Document Management** | View and delete indexed documents easily |
| 🎨 **Modern UI** | Clean interface with shadcn/ui components |
| 🔒 **Privacy First** | All processing happens locally on your machine |

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center" width="96">
      <img src="https://skillicons.dev/icons?i=nextjs" width="48" height="48" alt="Next.js" />
      <br>Next.js 15
    </td>
    <td align="center" width="96">
      <img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
      <br>React 19
    </td>
    <td align="center" width="96">
      <img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" />
      <br>TypeScript
    </td>
    <td align="center" width="96">
      <img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="Tailwind" />
      <br>Tailwind CSS
    </td>
    <td align="center" width="96">
      <img src="https://skillicons.dev/icons?i=docker" width="48" height="48" alt="Docker" />
      <br>Docker
    </td>
  </tr>
  <tr>
    <td align="center" width="96">
      <img src="https://ollama.com/public/ollama.png" width="48" height="48" alt="Ollama" />
      <br>Ollama
    </td>
    <td align="center" width="96">
      <img src="https://qdrant.tech/images/logo_with_text.svg" width="48" height="48" alt="Qdrant" />
      <br>Qdrant
    </td>
    <td align="center" width="96">
      <img src="https://lucide.dev/logo.light.svg" width="48" height="48" alt="Lucide" />
      <br>Lucide Icons
    </td>
    <td align="center" width="96">
      <img src="https://ui.shadcn.com/apple-touch-icon.png" width="48" height="48" alt="shadcn" />
      <br>shadcn/ui
    </td>
    <td align="center" width="96">
      <img src="https://pnpm.io/img/pnpm-no-name-with-frame.svg" width="48" height="48" alt="pnpm" />
      <br>pnpm
    </td>
  </tr>
</table>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js Frontend                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │ Upload Docs │  │ Chat UI     │  │ Document List   │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                    API Routes
                           │
┌─────────────────────────────────────────────────────────┐
│                    Backend Services                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │ Document    │  │ Embedding   │  │ RAG Query       │  │
│  │ Processor   │  │ Service     │  │ Service         │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
         │                 │                  │
    ┌────┴────┐       ┌────┴────┐        ┌────┴────┐
    │ Qdrant  │       │ Ollama  │        │ Ollama  │
    │ (Docker)│       │ Embed   │        │ llama3.2│
    └─────────┘       └─────────┘        └─────────┘
```

---

## 📂 Project Structure

```
simple_rag/
├── 🚀 start.sh                      # One-click setup & launch
├── 🐳 docker-compose.yml            # Qdrant container
├── 📦 package.json                  # Dependencies
├── src/
│   ├── app/
│   │   ├── 🏠 layout.tsx            # Root layout
│   │   ├── 📄 page.tsx              # Main page
│   │   └── api/
│   │       ├── 📤 upload/route.ts   # Document upload
│   │       ├── 💬 chat/route.ts     # RAG chat (streaming)
│   │       └── 📚 documents/route.ts # Document management
│   ├── components/
│   │   ├── 💬 chat-interface.tsx    # Chat UI
│   │   ├── 📤 document-upload.tsx   # Drag & drop upload
│   │   ├── 📋 document-list.tsx     # Indexed documents
│   │   ├── 💭 message.tsx           # Message rendering
│   │   └── ui/                      # shadcn components
│   └── lib/
│       ├── 🦙 ollama.ts             # Ollama client
│       ├── 🗄️ qdrant.ts             # Qdrant client
│       ├── 🔢 embeddings.ts         # Embedding generation
│       ├── 📄 document-processor.ts # PDF/text parsing
│       └── 🧠 rag.ts                # RAG query logic
```

---

## 🚀 Quick Start

### Prerequisites

- 🐳 **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop)
- 🦙 **Ollama** - [Download](https://ollama.ai)

### One-Command Launch 🎯

```bash
./start.sh
```

This script automatically:

1. ✅ Checks for pnpm, Docker, and Ollama
2. 🦙 Pulls llama3.2 and nomic-embed-text models
3. 🐳 Starts Qdrant via Docker Compose
4. 📦 Installs npm dependencies
5. 🚀 Launches the dev server at **<http://localhost:3000>**

---

## 📖 How It Works

### The RAG Pipeline

```
📄 Document Upload
       │
       ▼
┌──────────────┐
│   Chunking   │  Split into 500-char chunks with overlap
└──────────────┘
       │
       ▼
┌──────────────┐
│  Embedding   │  nomic-embed-text (768 dimensions)
└──────────────┘
       │
       ▼
┌──────────────┐
│   Qdrant     │  Store vectors with metadata
└──────────────┘


💬 User Query
       │
       ▼
┌──────────────┐
│  Embedding   │  Convert query to vector
└──────────────┘
       │
       ▼
┌──────────────┐
│   Search     │  Find top-5 similar chunks
└──────────────┘
       │
       ▼
┌──────────────┐
│   llama3.2   │  Generate response with context
└──────────────┘
       │
       ▼
📝 Streaming Response
```

---

## 📄 Supported File Types

| Type | Extensions | Description |
|------|------------|-------------|
| 📕 **PDF** | `.pdf` | Text-based PDF documents |
| 📝 **Text** | `.txt` | Plain text files |
| 📘 **Markdown** | `.md`, `.markdown` | Markdown documents |

---

## ⚙️ Configuration

| Setting | Default | Environment Variable |
|---------|---------|---------------------|
| 🦙 Chat Model | llama3.2 | `CHAT_MODEL` |
| 🔢 Embedding Model | nomic-embed-text | `EMBEDDING_MODEL` |
| 🌐 Ollama Host | localhost:11434 | `OLLAMA_HOST` |
| 🗄️ Qdrant Host | localhost | `QDRANT_HOST` |
| 🔌 Qdrant Port | 6333 | `QDRANT_PORT` |

---

## 🛠️ Manual Setup

<details>
<summary>Click to expand manual setup instructions</summary>

### 1. Install Ollama

```bash
# macOS
brew install ollama

# Linux
curl -fsSL https://ollama.ai/install.sh | sh
```

### 2. Pull Models

```bash
ollama serve &
ollama pull llama3.2
ollama pull nomic-embed-text
```

### 3. Start Qdrant

```bash
docker compose up -d
```

### 4. Install Dependencies

```bash
pnpm install
```

### 5. Start Development Server

```bash
pnpm dev
```

</details>

---

## 🐛 Troubleshooting

### Ollama not responding

```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# Restart Ollama
ollama serve
```

### Qdrant connection failed

```bash
# Check if container is running
docker ps | grep qdrant

# Restart container
docker compose down && docker compose up -d
```

### PDF parsing issues

- Ensure PDFs are text-based (not scanned images)
- Try converting to text format first

---

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `./start.sh` | Setup everything and start the app |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |

---

## 📄 License

This project is open source and available for personal/educational use.

---

## 🙏 Acknowledgments

- 🦙 [Ollama](https://ollama.ai) - Local LLM runtime
- 🗄️ [Qdrant](https://qdrant.tech) - Vector database
- ⚛️ [Next.js](https://nextjs.org) - React framework
- 🎨 [shadcn/ui](https://ui.shadcn.com) - UI components
- 💡 [Lucide](https://lucide.dev) - Beautiful icons

---

<p align="center">
  Made with 💚 by <strong>Samy DJEMILI</strong>
</p>

<p align="center">
  <a href="#top">⬆️ Back to top</a>
</p>
