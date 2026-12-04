from fastapi import APIRouter, HTTPException

from ..schemas import CommissionIn, CommissionLine, CommissionOut

router = APIRouter(prefix="/api/commission", tags=["commission"])

DEFAULT_SPLITS = {
    "Technical Closer": 35,
    "Industry Insider": 20,
    "C-Suite Translator": 20,
    "Workflow Detection": 15,
    "Dana Komuniti": 10,
}


@router.post("/calc", response_model=CommissionOut)
def calc(data: CommissionIn):
    """Kiraan deterministik (tanpa AI). Pecahan lalai boleh diganti jika jumlahnya 100%."""
    splits = data.splits or DEFAULT_SPLITS
    if abs(sum(splits.values()) - 100) > 0.001 or any(v < 0 for v in splits.values()):
        raise HTTPException(422, "Jumlah pecahan mesti tepat 100% dan tiada nilai negatif.")
    pool = round(data.deal_value * data.rate_percent / 100, 2)
    lines = [CommissionLine(role=r, percent=p, amount=round(pool * p / 100, 2)) for r, p in splits.items()]
    return CommissionOut(pool=pool, lines=lines)
