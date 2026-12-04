from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

Role = Literal["Technical Closer", "Industry Insider", "C-Suite Translator", "Workflow Detection"]
AgentName = Literal["scout", "qualifier", "proposal", "translator", "workflow", "visits"]


class MemberIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    contact: str = Field(min_length=3, max_length=200)
    role: Role

    @field_validator("name", "contact")
    @classmethod
    def strip(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("tidak boleh kosong")
        return v


class MemberOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    contact: str
    role: str
    created_at: datetime


class PostIn(BaseModel):
    name: str | None = Field(default=None, max_length=100)
    text: str = Field(min_length=1, max_length=1000)

    @field_validator("name")
    @classmethod
    def clean_name(cls, v: str | None) -> str | None:
        return (v or "").strip() or None

    @field_validator("text")
    @classmethod
    def clean_text(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("tidak boleh kosong")
        return v


class PostOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str | None
    text: str


class AgentIn(BaseModel):
    agent: AgentName
    input: str = Field(min_length=10, max_length=2000)


class AgentOut(BaseModel):
    agent: str
    output: str


class CommissionIn(BaseModel):
    deal_value: float = Field(gt=0, le=1_000_000_000)
    rate_percent: float = Field(gt=0, le=100)
    splits: dict[str, float] | None = None


class CommissionLine(BaseModel):
    role: str
    percent: float
    amount: float


class CommissionOut(BaseModel):
    pool: float
    lines: list[CommissionLine]
