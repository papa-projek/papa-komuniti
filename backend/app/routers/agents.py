from fastapi import APIRouter, Depends, HTTPException

from ..agents.runner import AgentUnavailable, run_agent
from ..ratelimit import limiter
from ..schemas import AgentIn, AgentOut

router = APIRouter(prefix="/api/agents", tags=["agents"])


@router.post("/run", response_model=AgentOut, dependencies=[Depends(limiter(10, 60))])
def run(data: AgentIn):
    try:
        output = run_agent(data.agent, data.input)
    except AgentUnavailable as exc:
        raise HTTPException(503, str(exc))
    return AgentOut(agent=data.agent, output=output)
