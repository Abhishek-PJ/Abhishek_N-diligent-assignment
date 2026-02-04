# Enterprise AI Knowledge Assistant

A prototype Retrieval Augmented Generation (RAG) chatbot built with Node.js and Express. The system answers employee questions about company policies by retrieving relevant documents and generating contextual responses.

---

## Project Overview

This backend service simulates an enterprise knowledge assistant that helps employees find answers to HR and company policy questions. When a user submits a query, the system:

1. Searches the knowledge base for relevant policy documents
2. Selects the most contextually appropriate document
3. Generates a conversational response using the retrieved content

The prototype demonstrates RAG architecture patterns without requiring external AI infrastructure.

---

## Architecture

### RAG Pipeline

```
┌─────────────┐     ┌─────────────┐     ┌──────────────────┐     ┌─────────────────────┐
│ User Query  │ ──► │  Retrieval  │ ──► │ Context Selection│ ──► │ Response Generation │
└─────────────┘     └─────────────┘     └──────────────────┘     └─────────────────────┘
```

| Stage | Description |
|-------|-------------|
| **User Query** | Employee submits a natural language question via API |
| **Retrieval** | System searches knowledge base for matching documents |
| **Context Selection** | Best matching document is selected based on relevance score |
| **Response Generation** | Conversational answer is generated using document content |

### Component Simulation

Due to time constraints, production components are simulated while preserving the RAG architecture:

| Production Component | Prototype Implementation |
|---------------------|-------------------------|
| Pinecone Vector DB | Keyword similarity search using token overlap scoring |
| LLaMA LLM | Deterministic response generator using template-based formatting |

This approach allows rapid prototyping and testing of the RAG pipeline without external dependencies.

---

## Folder Structure

```
diligent-ai-assistant/
│
├── package.json          # Project dependencies and scripts
├── README.md             # Project documentation
├── .gitignore            # Git ignore rules
│
└── src/
    ├── server.js         # Express server entry point
    │
    ├── public/
    │   └── index.html    # Chat UI (single page application)
    │
    ├── data/
    │   └── knowledge.js  # Mock vector database (8 HR policy records)
    │
    ├── services/
    │   ├── retriever.js  # Document retrieval engine (simulates vector search)
    │   └── llm.js        # Response generator (simulates LLM)
    │
    └── routes/
        └── chat.js       # Chat API endpoint handler
```

### File Descriptions

| File | Purpose |
|------|---------|
| `server.js` | Express application setup, middleware, route mounting, static file serving |
| `index.html` | Chat UI with message input, send button, and conversation display |
| `knowledge.js` | Knowledge base array with policy documents (id, title, content, keywords) |
| `retriever.js` | Tokenization and similarity scoring for document retrieval |
| `llm.js` | Template-based response generation using retrieved context |
| `chat.js` | POST endpoint handling, request validation, response formatting |

---

## Setup Instructions

### Prerequisites

- Node.js v16 or higher
- npm

### Installation

```bash
# Navigate to project directory
cd diligent-ai-assistant

# Install dependencies
npm install

# Start the server
npm start
```

The server will start on `http://localhost:3000`.

---

## Usage

### Web Interface

Open `http://localhost:3000` in your browser to access the chat UI.

Features:
- Text input for questions
- Send button (or press Enter)
- Conversation history display
- Source attribution for each response

---

## API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

#### Chat UI

```
GET /
```

Serves the chat interface (index.html)

#### Chat API

#### Chat Endpoint

```
POST /api/
```

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "message": "string (required)"
}
```

**Success Response (200):**
```json
{
  "reply": "string - AI-generated response",
  "source": "string | null - Title of matched document"
}
```

**Error Response (400):**
```json
{
  "error": "Bad Request",
  "message": "Message is required and must be a string"
}
```

### Example

**Request:**
```bash
curl -X POST http://localhost:3000/api/ \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the leave policy?"}'
```

**Response:**
```json
{
  "reply": "Happy to help! Based on our leave policy, here's what you need to know:\n\nEmployees are entitled to 24 days of paid leave per year, which includes 18 casual leaves and 6 sick leaves. Leave requests must be submitted at least 3 days in advance through the HR portal for approval. Unused casual leaves can be carried forward to the next year, up to a maximum of 5 days.\n\nIs there anything else you'd like to know about this or any other company policy?",
  "source": "Leave Policy"
}
```

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| CORS | Cross-origin resource sharing |

---

## Knowledge Base Topics

The prototype includes 8 HR policy documents:

1. Leave Policy
2. Work From Home Policy
3. Office Timing
4. Reimbursement Policy
5. Security Policy
6. Password Policy
7. Company Holidays
8. Laptop Usage Rules

---

## Assumptions and Limitations

### Prototype Constraints

- **No real embeddings**: Document matching uses keyword overlap instead of semantic vector embeddings
- **No external LLM**: Responses are generated using templates rather than actual language model inference
- **In-memory storage**: Knowledge base is stored in a JavaScript array, not a persistent database
- **Single document retrieval**: Returns only the best match instead of top-k results

### Production Recommendations

For production deployment, consider:

- Integrating Pinecone, Weaviate, or Milvus for vector storage
- Connecting to OpenAI, Anthropic, or self-hosted LLaMA for response generation
- Adding authentication and rate limiting
- Implementing document chunking for longer content
- Adding conversation history for multi-turn dialogues
---

