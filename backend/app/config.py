from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = 'postgresql+asyncpg://kakeibo:kakeibo@db:5432/kakeibo'
    CORS_ORIGINS: str = 'http://localhost:3000'

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(',')]


settings = Settings()
