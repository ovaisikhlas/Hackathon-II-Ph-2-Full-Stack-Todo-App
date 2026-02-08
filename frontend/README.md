# Todo App - Hackathon II Full Stack Application 
 
This is a full-stack todo application built with: 
 
- Frontend: Next.js 16+, TypeScript, Tailwind CSS 
- Backend: Python FastAPI, SQLModel 
- Database: Neon Serverless PostgreSQL 
- Authentication: Better Auth with JWT 
 
## Project Structure 
 
\`\`\` 
hackathon-todo/ 
ÃÄÄ .spec-kit/          # Spec-Kit configuration 
ÃÄÄ specs/              # Specification files 
ÃÄÄ frontend/           # Next.js frontend application 
³   ÃÄÄ app/            # App Router pages 
³   ÃÄÄ components/     # Reusable UI components 
³   ÃÄÄ contexts/       # React contexts 
³   ÃÄÄ lib/            # Utilities and API client 
³   ÀÄÄ ... 
ÃÄÄ backend/            # FastAPI backend application 
³   ÃÄÄ main.py         # FastAPI application 
³   ÃÄÄ models.py       # SQLModel database models 
³   ÃÄÄ db.py           # Database connection 
³   ÃÄÄ auth/           # Authentication modules 
³   ÀÄÄ ... 
ÃÄÄ docker-compose.yml 
ÀÄÄ README.md 
\`\`\` 
 
## Setup Instructions 
 
### Prerequisites 
- Docker (optional, for containerized deployment) 
 
### Backend Setup 
 
1. Navigate to the backend directory: 
   \`\`\`bash 
   cd backend 
   \`\`\` 
2. Install dependencies: 
   \`\`\`bash 
   pip install -r requirements.txt 
   \`\`\` 
3. Set up environment variables: 
   \`\`\`bash 
   cp .env.example .env  # if available 
   # Update the .env file with your database connection details 
   \`\`\` 
4. Run the backend: 
   \`\`\`bash 
   uvicorn main:app --reload --port 8000 
   \`\`\` 
 
### Frontend Setup 
 
1. Navigate to the frontend directory: 
   \`\`\`bash 
   cd frontend 
   \`\`\` 
2. Install dependencies: 
   \`\`\`bash 
   npm install 
   \`\`\` 
3. Run the development server: 
   \`\`\`bash 
   npm run dev 
   \`\`\` 
 
The application will be available at \`http://localhost:3000\` 
 
## API Endpoints 
 
The backend exposes the following API endpoints: 
 
- \`GET /api/{user_id}/tasks\` - Get all tasks for a user 
- \`POST /api/{user_id}/tasks\` - Create a new task 
- \`GET /api/{user_id}/tasks/{id}\` - Get a specific task 
- \`PUT /api/{user_id}/tasks/{id}\` - Update a task 
- \`DELETE /api/{user_id}/tasks/{id}\` - Delete a task 
- \`PATCH /api/{user_id}/tasks/{id}/complete\` - Toggle task completion 
 
All endpoints require a valid JWT token in the Authorization header.
