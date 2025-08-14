from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Tuple
from .services.reaction_qna import analyze_reaction
from .services.mechanism_graphics import draw_reaction_png

app = FastAPI(title="Open Chemistry Platform API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReactionQNARequest(BaseModel):
    reactants: List[str]
    stoichiometry: List[float] = []
    reagents: List[str] = []
    solvent: Optional[str] = None
    temperature_c: Optional[Tuple[float, float]] = None
    atmosphere: Optional[str] = None
    extras: Optional[str] = None

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/backend_url.json")
def backend_url(request: Request):
    origin = str(request.base_url).rstrip('/')
    return {"backend_base_url": origin}

@app.post("/api/reaction/qna")
def reaction_qna(payload: ReactionQNARequest):
    return analyze_reaction(payload.model_dump())

@app.get("/api/reaction/diagram")
def reaction_diagram(reactants_smiles: str, product_smiles: str = ""):
    png = draw_reaction_png(reactants_smiles, product_smiles)
    return Response(content=png, media_type="image/png")
