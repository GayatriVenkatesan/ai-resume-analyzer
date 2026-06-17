import os
from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List

# Determine the directory where this file resides, to load the .env relative to it
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
env_path = os.path.join(BASE_DIR, ".env")

class Settings(BaseSettings):
    GEMINI_API_KEY: str = Field(default="")
    MAX_FILE_SIZE_MB: int = Field(default=5)
    ALLOWED_FILE_TYPES: str = Field(default="pdf,docx")

    @property
    def allowed_types_list(self) -> List[str]:
        return [t.strip().lower() for t in self.ALLOWED_FILE_TYPES.split(",")]

    class Config:
        env_file = env_path
        env_file_encoding = "utf-8"
        extra = "ignore"

settings = Settings()
