# Python Code Runner

A simple full-stack web application that allows users to write and execute Python code directly from the browser.

## Tech Stack

### Frontend
- React
- Vite
- Monaco Editor

### Backend
- Node.js
- Express.js

---

## Features

- Python code execution
- Monaco code editor
- Output + error handling
- 2-second execution timeout
- Temporary file cleanup after execution

---

## Project Structure

```bash
frontend/
backend/
```

---

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Learningwhim/py-runner.git
```

---

### 2. Setup frontend

```bash
cd frontend
npm install
npm run dev
```

---

### 3. Setup backend

```bash
cd backend
npm install
node index.js
```

---

## API Endpoint

### POST `/runpy`

### Request Body

```json
{
  "code": "print('Hello')"
}
```

---

## Test Cases

### Success Case

```python
print("Hello Empower")
```

### Timeout Case

```python
while True:
    pass
```

---

## Security Risks in Current Implementation

The backend currently executes arbitrary Python code directly on the server, which still introduces several security risks such as:

- High CPU or memory consumption
- Filesystem access
- Malicious subprocess execution
- Abuse through repeated requests

Although a strict 2-second timeout is enforced, the execution is not fully isolated since it is not running inside a sandboxed/containerized environment.

---

## Scaling for Production

If this system had to support hundreds of concurrent users, I would redesign the architecture using:

- Docker-based isolated execution workers
- Redis/BullMQ job queues
- Separate execution worker services
- Autoscaling containers
- Rate limiting and concurrency controls

This would prevent the main application server from crashing under heavy load and improve overall execution safety.
