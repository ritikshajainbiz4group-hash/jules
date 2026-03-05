# Resume Analyzer (RAG)

A React and TypeScript application that uses LangChain and RAG (Retrieval-Augmented Generation) to read and analyze PDF resumes. Upload a resume, provide your OpenAI API key, and ask any questions about the resume content.

## Features

- **PDF Parsing**: Uses `pdfjs-dist` to extract text from uploaded PDF files.
- **RAG Pipeline**: Implements a full RAG workflow using LangChain:
  - Text splitting with `RecursiveCharacterTextSplitter`.
  - In-memory vector store with `MemoryVectorStore`.
  - Question-answering with `ChatOpenAI` (GPT-4o-mini).
- **Interactive Chat**: Ask specific questions about work experience, skills, or any other details in the resume.

## Setup Instructions

### 1. Prerequisites

- Node.js (v20 or higher)
- An OpenAI API Key ([Get one here](https://platform.openai.com/))

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### 4. How to Use

1. Enter your **OpenAI API Key** in the input field.
2. Upload a **PDF Resume**.
3. Click **Process Resume**.
4. Once processed, use the chat box to ask questions like "What are this person's top skills?" or "Summarize their work experience."

## Technologies Used

- **React** & **Vite**
- **TypeScript**
- **LangChain** ecosystem:
  - `@langchain/core`
  - `@langchain/openai`
  - `@langchain/textsplitters`
  - `langchain` (for chains and vector stores)
- **pdfjs-dist** for PDF text extraction
