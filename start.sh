#!/bin/bash

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo ""
echo -e "${CYAN}╔════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║  🧠 Simple RAG - Setup & Launch Script 🚀  ║${NC}"
echo -e "${CYAN}╚════════════════════════════════════════════╝${NC}"
echo ""

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to wait for a service to be ready
wait_for_service() {
    local url=$1
    local name=$2
    local max_attempts=30
    local attempt=1

    echo -e "${YELLOW}⏳ Waiting for $name to be ready...${NC}"
    while [ $attempt -le $max_attempts ]; do
        if curl -s "$url" >/dev/null 2>&1; then
            echo -e "${GREEN}✅ $name is ready!${NC}"
            return 0
        fi
        echo "   ⏱️  Attempt $attempt/$max_attempts..."
        sleep 2
        attempt=$((attempt + 1))
    done
    echo -e "${RED}❌ $name failed to start after $max_attempts attempts${NC}"
    return 1
}

# Check for pnpm
echo -e "${YELLOW}📦 Checking for pnpm...${NC}"
if ! command_exists pnpm; then
    echo -e "${YELLOW}📥 pnpm not found. Installing...${NC}"
    if command_exists npm; then
        npm install -g pnpm
    elif command_exists brew; then
        brew install pnpm
    else
        echo -e "${RED}❌ Cannot install pnpm. Please install npm or brew first.${NC}"
        exit 1
    fi
fi
echo -e "${GREEN}✅ pnpm is installed: $(pnpm --version)${NC}"

# Check for Docker
echo ""
echo -e "${YELLOW}🐳 Checking for Docker...${NC}"
if ! command_exists docker; then
    echo -e "${RED}❌ Docker is not installed.${NC}"
    echo "   👉 Please install Docker Desktop from: https://www.docker.com/products/docker-desktop"
    exit 1
fi

# Check if Docker daemon is running
if ! docker info >/dev/null 2>&1; then
    echo -e "${RED}❌ Docker daemon is not running. Please start Docker Desktop.${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Docker is running${NC}"

# Check for Ollama
echo ""
echo -e "${YELLOW}🦙 Checking for Ollama...${NC}"
if ! command_exists ollama; then
    echo -e "${RED}❌ Ollama is not installed.${NC}"
    echo "   👉 Please install Ollama from: https://ollama.ai"
    echo ""
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo "   🍎 For macOS: brew install ollama"
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        echo "   🐧 For Linux: curl -fsSL https://ollama.ai/install.sh | sh"
    fi
    exit 1
fi
echo -e "${GREEN}✅ Ollama is installed${NC}"

# Check if Ollama is running
echo ""
echo -e "${YELLOW}🔌 Checking if Ollama is running...${NC}"
if ! curl -s http://localhost:11434/api/tags >/dev/null 2>&1; then
    echo -e "${YELLOW}🚀 Starting Ollama...${NC}"
    ollama serve &
    sleep 3
fi
echo -e "${GREEN}✅ Ollama is running${NC}"

# Pull required models
echo ""
echo -e "${YELLOW}🤖 Checking for required Ollama models...${NC}"

# Check and pull llama3.2
if ! ollama list | grep -q "llama3.2"; then
    echo -e "${YELLOW}📥 Pulling llama3.2 model (this may take a while)...${NC}"
    ollama pull llama3.2
fi
echo -e "${GREEN}✅ llama3.2 model is ready${NC}"

# Check and pull nomic-embed-text
if ! ollama list | grep -q "nomic-embed-text"; then
    echo -e "${YELLOW}📥 Pulling nomic-embed-text model...${NC}"
    ollama pull nomic-embed-text
fi
echo -e "${GREEN}✅ nomic-embed-text model is ready${NC}"

# Start Qdrant with Docker Compose
echo ""
echo -e "${YELLOW}🗄️  Starting Qdrant vector database...${NC}"
if docker ps | grep -q qdrant; then
    echo -e "${GREEN}✅ Qdrant is already running${NC}"
else
    docker compose up -d
    wait_for_service "http://localhost:6333/collections" "Qdrant"
fi

# Install dependencies
echo ""
echo -e "${YELLOW}📚 Installing npm dependencies...${NC}"
pnpm install

# Start the development server
echo ""
echo -e "${CYAN}╔════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║  🎉 Starting Next.js development server   ║${NC}"
echo -e "${CYAN}╚════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}🌐 Open your browser at: ${CYAN}http://localhost:3000${NC}"
echo -e "${GREEN}📄 Upload documents and start chatting! 💬${NC}"
echo ""

pnpm dev
