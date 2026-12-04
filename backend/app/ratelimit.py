"""Had kadar ringkas dalam memori (per IP). Untuk produksi berbilang instance, guna Redis."""
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request


def limiter(max_calls: int, per_seconds: int):
    hits: dict[str, deque] = defaultdict(deque)

    def dep(request: Request) -> None:
        # Di belakang proxy (Render/Railway), tetapkan uvicorn --proxy-headers
        ip = request.client.host if request.client else "unknown"
        now = time.monotonic()
        q = hits[ip]
        while q and now - q[0] > per_seconds:
            q.popleft()
        if len(q) >= max_calls:
            raise HTTPException(429, "Terlalu banyak permintaan. Cuba sebentar lagi.")
        q.append(now)

    return dep
