import time
import uuid
from fastapi import APIRouter, HTTPException
from ..schemas import ImageGenerationRequest, VideoGenerationRequest, TaskResponse, TaskStatusResponse, TaskStatusRequest
from ..common.response import ResponseModel

router = APIRouter()

# 模拟任务存储 (在实际生产中应使用 Redis 或数据库)
# 格式: task_id -> {"start_time": timestamp, "type": "image" | "video"}
MOCK_TASK_STORE = {}

@router.post("/api/generate/image", response_model=ResponseModel[TaskResponse], tags=["generation"])
async def generate_image(request: ImageGenerationRequest):
    """
    提交图像生成任务 (Mock)
    """
    task_id = f"img_{int(time.time())}_{uuid.uuid4().hex[:8]}"
    MOCK_TASK_STORE[task_id] = {
        "start_time": time.time(),
        "type": "image",
        "params": request.dict()
    }
    data = TaskResponse(task_id=task_id, status="pending")
    return ResponseModel(data=data)

@router.post("/api/generate/video", response_model=ResponseModel[TaskResponse], tags=["generation"])
async def generate_video(request: VideoGenerationRequest):
    """
    提交视频生成任务 (Mock)
    """
    task_id = f"vid_{int(time.time())}_{uuid.uuid4().hex[:8]}"
    MOCK_TASK_STORE[task_id] = {
        "start_time": time.time(),
        "type": "video",
        "params": request.dict()
    }
    data = TaskResponse(task_id=task_id, status="pending")
    return ResponseModel(data=data)

@router.post("/api/status", response_model=ResponseModel[TaskStatusResponse], tags=["status"])
async def get_task_status(request: TaskStatusRequest):
    """
    获取任务状态 (Mock: 模拟5秒后完成)
    """
    task_id = request.task_id
    start_time = 0
    task_type = "unknown"
    
    if task_id in MOCK_TASK_STORE:
        start_time = MOCK_TASK_STORE[task_id]["start_time"]
        task_type = MOCK_TASK_STORE[task_id]["type"]
    else:
        # 尝试从ID解析时间戳作为备选方案 (格式: type_timestamp_uuid)
        try:
            parts = task_id.split('_')
            if len(parts) >= 3:
                start_time = int(parts[1])
                if task_id.startswith("img"):
                    task_type = "image"
                elif task_id.startswith("vid"):
                    task_type = "video"
        except:
            # 如果解析失败，就当作没找到
            pass
            
    if start_time == 0:
         raise HTTPException(status_code=404, detail="Task not found")

    current_time = time.time()
    elapsed = current_time - start_time
    
    # 模拟处理时间: 5秒
    PROCESS_TIME = 5.0
    
    if elapsed < PROCESS_TIME:
        progress = int((elapsed / PROCESS_TIME) * 100)
        data = TaskStatusResponse(
            task_id=task_id,
            status="processing",
            progress=progress
        )
        return ResponseModel(data=data)
    else:
        # 生成一个虚拟的结果URL
        if task_type == "image":
            # 使用 Lorem Picsum 作为示例图片
            result_url = f"https://picsum.photos/seed/{task_id}/1024/1024" 
        else:
            # 示例视频
            result_url = "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4" 
            
        data = TaskStatusResponse(
            task_id=task_id,
            status="completed",
            progress=100,
            result_url=result_url
        )
        return ResponseModel(data=data)
