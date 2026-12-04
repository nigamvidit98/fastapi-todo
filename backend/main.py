from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.docs import get_swagger_ui_html
from pydantic import BaseModel
from pymongo import MongoClient
from bson import ObjectId
from prometheus_fastapi_instrumentator import Instrumentator
import uuid
import os

# -------- DATABASE -------- #
MONGO_URI = os.getenv("MONGO_URI")
MONGO_DB = os.getenv("MONGO_DB")

client = MongoClient(MONGO_URI)
db = client[MONGO_DB]
collection = db["todos"]

# -------- APP -------- #
app = FastAPI(
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)

# -------- METRICS -------- #
Instrumentator().instrument(app).expose(app, include_in_schema=False)

# -------- CORS -------- #
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------- MODELS -------- #
class TodoCreate(BaseModel):
    task: str


class TodoResponse(BaseModel):
    id: str
    task: str


# -------- HELPER -------- #
def serialize_todo(todo) -> dict:
    return {
        "id": todo["id"],   # 👈 using custom id
        "task": todo["task"]
    }


# -------- ROUTER -------- #
api_router = APIRouter(prefix="/api")


# -------- CUSTOM DOCS -------- #
@app.get("/docs", include_in_schema=False)
def custom_docs():
    return get_swagger_ui_html(
        openapi_url="/api/openapi.json",
        title="API Docs",
        swagger_ui_parameters={"url": "/api/openapi.json"},
    )


# -------- ROUTES -------- #

@api_router.get("/health")
def health():
    return {"status": "ok"}


@api_router.get("/")
def read_root():
    return {"message": "Todo API is running"}


# -------- CREATE TODO -------- #
@api_router.post("/todos", response_model=TodoResponse)
def add_todo(todo: TodoCreate):
    custom_id = str(uuid.uuid4())

    collection.insert_one({
        "_id": ObjectId(),     # internal
        "id": custom_id,       # 👈 public id
        "task": todo.task
    })

    return {
        "id": custom_id,
        "task": todo.task
    }


# -------- GET ALL TODOS -------- #
@api_router.get("/todos", response_model=list[TodoResponse])
def get_todos():
    todos = collection.find()
    return [serialize_todo(todo) for todo in todos]


# -------- UPDATE TODO -------- #
@api_router.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: str, todo: TodoCreate):
    result = collection.update_one(
        {"id": todo_id},
        {"$set": {"task": todo.task}}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Todo not found")

    return {
        "id": todo_id,
        "task": todo.task
    }


# -------- DELETE TODO -------- #
@api_router.delete("/todos/{todo_id}")
def delete_todo(todo_id: str):
    result = collection.delete_one({"id": todo_id})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Todo not found")

    return {"message": "Deleted successfully"}


# -------- REGISTER ROUTER -------- #
app.include_router(api_router)