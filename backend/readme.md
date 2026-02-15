
### Prerequisites
1. Install Docker Desktop: https://www.docker.com/products/docker-desktop/
2. Install Ollama: https://ollama.com/download
3. Pull Llama model: `ollama pull llama3.2:3b`

### Setup
1. Clone/download this folder
2. Open terminal in this folder
3. Start services:
   ```bash
   docker-compose up -d
   ollama serve