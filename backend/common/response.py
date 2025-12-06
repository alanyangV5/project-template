from typing import Generic, TypeVar, Optional
from pydantic import BaseModel

T = TypeVar("T")

class ResponseModel(BaseModel, Generic[T]):
    code: str = "200"
    message: str = "success"
    data: Optional[T] = None

    class Config:
        arbitrary_types_allowed = True
