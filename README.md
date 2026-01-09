📝 Blog Socio – FastAPI Blog Application

A simple full-stack blog/feed application built using FastAPI, SQLAlchemy, and vanilla JavaScript.
Users can create posts, view all posts in a feed, and delete posts.

This project demonstrates backend API development, database relationships, and frontend–backend integration.

🚀 Features

Create blog posts with title, content, and author

View all posts in a feed layout

Delete posts

REST API built with FastAPI

Database integration using SQLAlchemy ORM

Schema validation using Pydantic

Simple frontend using HTML, CSS, and JavaScript

CORS enabled for frontend communication

🏗️ Project Structure
BLOG_Socio/
│
├── backend/
│   ├── main.py        # FastAPI routes and app setup
│   ├── database.py    # Database connection and session
│   ├── model.py       # SQLAlchemy ORM models
│   └── schema.py      # Pydantic schemas
│
├── frontend/
│   ├── index.html     # Frontend UI
│   ├── style.css      # Styling
│   └── script.js      # API interaction logic
│
├── .gitignore
└── README.md

🧠 Tech Stack
Backend

Python

FastAPI

SQLAlchemy

Pydantic

Uvicorn

Frontend

HTML

CSS

JavaScript (Fetch API)

Database

PostgreSQL / SQLite (via SQLAlchemy)

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/your-username/blog-socio.git
cd blog-socio

2️⃣ Create Virtual Environment
python -m venv .venv


Activate it (Windows):

.venv\Scripts\activate

3️⃣ Install Dependencies
pip install fastapi uvicorn sqlalchemy python-dotenv


If using PostgreSQL:

pip install psycopg2-binary

4️⃣ Environment Variables

Create a .env file inside the backend folder:

database_string=postgresql://username:password@localhost:5432/database_name

5️⃣ Run the Backend Server

If main.py is inside the backend folder:

python -m uvicorn backend.main:app --reload


Server runs at:

http://127.0.0.1:8000


API docs:

http://127.0.0.1:8000/docs

6️⃣ Run the Frontend

Open frontend/index.html using Live Server (VS Code) or directly in the browser.

Frontend URL:

http://127.0.0.1:5500

📡 API Endpoints
Method	Endpoint	Description
GET	/	Health check
GET	/posts	Get all posts
GET	/posts/{id}	Get post by ID
POST	/posts	Create a new post
DELETE	/posts/{id}	Delete a post
🧩 Database Models
Author

author_id

username

Post

post_id

title

content

created_at

author_id

(Relationship: One Author → Many Posts)

📌 What This Project Demonstrates

CRUD operations using FastAPI

REST API design

SQLAlchemy ORM relationships

Dependency Injection in FastAPI

Frontend and backend integration

Clean project structure

🚧 Future Improvements

Authentication & authorization

Edit/update post functionality

Pagination

User registration

Deployment (Docker / Render / Railway)

👨‍💻 Author

Nishot Timalsina
Built as a learning project 🚀
