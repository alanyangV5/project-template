from fastapi import Request
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException
from fastapi.exceptions import RequestValidationError
from .response import ResponseModel

async def global_exception_handler(request: Request, exc: Exception):
    if isinstance(exc, StarletteHTTPException):
        return JSONResponse(
            status_code=exc.status_code,
            content=ResponseModel(
                code=str(exc.status_code),
                message=exc.detail,
                data=None
            ).dict()
        )
    
    if isinstance(exc, RequestValidationError):
        return JSONResponse(
            status_code=422,
            content=ResponseModel(
                code="422",
                message="Validation Error",
                data={"errors": exc.errors()}
            ).dict()
        )

    # Generic catch-all
    return JSONResponse(
        status_code=500,
        content=ResponseModel(
            code="500",
            message=f"Internal Server Error: {str(exc)}",
            data=None
        ).dict()
    )
