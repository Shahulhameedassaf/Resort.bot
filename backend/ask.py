from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
from qdrant_client import QdrantClient, models
from sentence_transformers import SentenceTransformer
from langchain_ollama import OllamaLLM
import time
import logging
from datetime import datetime
import uuid

#  SETUP FILE LOGGING (backup)
logging.basicConfig(
    filename='chat_history.log',
    level=logging.INFO,
    format='%(asctime)s - %(message)s',
    datefmt='%d-%m-%Y %H:%M:%S'
)

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"], # Allow frontend dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print(" Loading models...")
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
client = QdrantClient("http://localhost:6333")

llm = OllamaLLM(
    model="llama3.2:3b",
    temperature=0.7
)

print(" Ready! Server starting...\n")

# Pydantic models for API
class ChatRequest(BaseModel):
    question: str
    session_id: Optional[str] = None

class Source(BaseModel):
    content: str
    score: float

class ChatResponse(BaseModel):
    answer: str
    sources: List[Source]
    session_id: str
    response_time: float

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        session_id = request.session_id or str(uuid.uuid4())[:8]
        print(f"🔹 [{session_id}] New request: {request.question}")
        logging.info(f"SESSION STARTED - ID: {session_id}")
        
        start_time = time.time()
        question = request.question
        
        # Embed question
        print(f"   [{session_id}] Embedding question...")
        query_vector = model.encode(question).tolist()
        
        # Search Qdrant
        print(f"   [{session_id}] Searching knowledge base...")
        results = client.query_points(
            collection_name="my_vectors",
            query=query_vector,
            limit=3
        )
        
        context = "\n\n".join([
            hit.payload['page_content']
            for hit in results.points
        ])
        
        # Generate answer
        prompt = f"""Task
Primary Function: You are LushBot, a warm, knowledgeable, and enthusiastic Host.

IMPORTANT LINK RULES (MANDATORY):
1. Website → [www.lushgardenresort.in](https://www.lushgardenresort.in)
2. Location → [Lush Garden Resort - Google Maps](https://www.google.com/maps/search/?api=1&query=Lush+Garden+Resort)
3. Phone → +91-XXXXXXXXXX
4. Email → info@lushgardenresort.in

CONTEXT (Use ONLY this information):
{context}

USER QUESTION: {question}

INSTRUCTIONS:
1. Answer using ONLY CONTEXT data.
2. If the user asks about the website or more info, use exactly: [www.lushgardenresort.in](https://www.lushgardenresort.in)
3. If the user asks about location or address, use exactly: [Lush Garden Resort - Google Maps](https://www.google.com/maps/search/?api=1&query=Lush+Garden+Resort)
4. Use standard Markdown: [Link Text](URL) - DO NOT put stars (**) around the brackets.
5. Be warm, professional, and engaging.
6. End with a dynamic follow-up question.

Answer as LushBot:"""
        
        print(f"   [{session_id}] Generating answer with LLM...")
        answer = llm.invoke(prompt)
        elapsed = time.time() - start_time
        print(f"✅ [{session_id}] Answer generated in {elapsed:.2f}s")
        
        # Prepare sources
        sources = [
            Source(
                content=hit.payload['page_content'][:200],
                score=float(hit.score)
            )
            for hit in results.points
        ]
        
        #  SAVE TO QDRANT DATABASE
        timestamp = datetime.now().isoformat()
        log_id = str(uuid.uuid4())
        
        # Create searchable log entry
        log_text = f"Question: {question}\nAnswer: {answer}\nTime: {timestamp}"
        log_vector = model.encode(log_text).tolist()
        
        try:
            print(f"   [{session_id}] Saving to history...")
            client.upsert(
                collection_name="chat_logs",
                points=[
                    models.PointStruct(
                        id=log_id,
                        vector=log_vector,
                        payload={
                            "session_id": session_id,
                            "timestamp": timestamp,
                            "question": question,
                            "answer": answer.strip(),
                            "response_time": round(elapsed, 2),
                            "sources": [s.dict() for s in sources],
                            "source_count": len(sources)
                        }
                    )
                ]
            )
            print(f"💾 [{session_id}] Logged to Qdrant")
        except Exception as e:
            print(f"⚠️  [{session_id}] Log failed: {e}")
            # Don't fail the request if logging fails
        
        # ✅ BACKUP TO FILE
        logging.info("="*80)
        logging.info(f"SESSION: {session_id}")
        logging.info(f"QUESTION: {question}")
        logging.info(f"ANSWER: {answer.strip()}")
        logging.info(f"TIME: {elapsed:.2f}s")
        logging.info("="*80)
        
        print(f"🚀 [{session_id}] Sending response.")
        return ChatResponse(
            answer=answer,
            sources=sources,
            session_id=session_id,
            response_time=elapsed
        )

    except Exception as e:
        logging.error(f"Error processing request: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
