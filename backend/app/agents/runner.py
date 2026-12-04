import httpx
from anthropic import Anthropic, APIError

from ..config import settings
from .prompts import PROMPTS


class AgentUnavailable(Exception):
    """Ejen AI belum dikonfigurasi atau penyedia tidak dapat dihubungi."""


def run_agent(agent: str, user_input: str) -> str:
    if settings.ai_provider.lower() == "ollama":
        try:
            resp = httpx.post(
                f"{settings.ollama_base_url.rstrip('/')}/api/chat",
                json={
                    "model": settings.ollama_model,
                    "stream": False,
                    "messages": [
                        {"role": "system", "content": PROMPTS[agent]},
                        {"role": "user", "content": user_input},
                    ],
                },
                timeout=120.0,
            )
            resp.raise_for_status()
            text = resp.json().get("message", {}).get("content", "").strip()
        except (httpx.HTTPError, ValueError, AttributeError) as exc:
            raise AgentUnavailable(
                "Ollama tidak tersedia. Pastikan Ollama sedang berjalan dan model telah dimuat turun."
            ) from exc
    elif settings.ai_provider.lower() == "anthropic":
        if not settings.anthropic_api_key:
            raise AgentUnavailable("Ejen AI belum diaktifkan di pelayan ini.")
        client = Anthropic(api_key=settings.anthropic_api_key, timeout=30.0)
        try:
            resp = client.messages.create(
                model=settings.anthropic_model,
                max_tokens=700,
                system=PROMPTS[agent],
                messages=[{"role": "user", "content": user_input}],
            )
        except APIError as exc:
            raise AgentUnavailable("Perkhidmatan AI tidak tersedia buat masa ini. Cuba lagi sebentar.") from exc
        text = "".join(b.text for b in resp.content if b.type == "text").strip()
    else:
        raise AgentUnavailable("Penyedia AI tidak dikenali. Pilih 'ollama' atau 'anthropic'.")
    return text or "Tiada output. Cuba huraikan situasi dengan lebih terperinci."
