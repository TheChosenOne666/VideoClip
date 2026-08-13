"""配置加载：从环境变量 / .env 读取，集中管理 AI 微服务所需凭证。

本地优先：所有密钥均来自用户本地 .env，不依赖平台托管。
"""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "vca-ai-worker"

    # 火山方舟 LLM（豆包）
    ark_api_key: str = ""
    # 火山引擎 ASR
    volc_asr_app_id: str = ""
    volc_asr_access_token: str = ""
    volc_asr_cluster: str = "volcengine_pcm"

    # 内部服务鉴权（NestJS ↔ ai-worker 调用校验）
    internal_token: str = "dev-internal-token-change-me"

    log_level: str = "INFO"


settings = Settings()
