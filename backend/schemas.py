from pydantic import BaseModel
from typing import Optional

class ImageGenerationRequest(BaseModel):
    prompt: str
    negative_prompt: Optional[str] = None
    width: int = 1024
    height: int = 1024
    num_inference_steps: int = 30

class VideoGenerationRequest(BaseModel):
    prompt: str
    image_url: Optional[str] = None
    duration: int = 5

class TaskResponse(BaseModel):
    task_id: str
    status: str
    message: str = "Task submitted successfully"

class TaskStatusResponse(BaseModel):
    task_id: str
    status: str
    result_url: Optional[str] = None
    progress: int = 0

class TaskStatusRequest(BaseModel):
    task_id: str
