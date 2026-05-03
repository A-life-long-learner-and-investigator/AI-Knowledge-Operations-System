from fastapi import APIRouter, UploadFile, File
from app.services.ingestion import ingest_file

router = APIRouter()


@router.post("/")
async def upload(file: UploadFile = File(...)):

    file_bytes = await file.read()

    result = ingest_file(
        file_bytes=file_bytes,
        filename=file.filename,
        source="upload"
    )

    return result