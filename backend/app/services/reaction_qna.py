from __future__ import annotations
from typing import List, Optional, Tuple, Dict, Any
from pydantic import BaseModel
from .predictor import predict_product_smiles
from .integrations import search_crossref

class ReactionQuery(BaseModel):
    reactants: List[str]
    stoichiometry: List[float] = []
    reagents: List[str] = []
    solvent: Optional[str] = None
    temperature_c: Optional[Tuple[float, float]] = None
    atmosphere: Optional[str] = None
    extras: Optional[str] = None

def analyze_reaction(q: Dict[str, Any]) -> Dict[str, Any]:
    rq = ReactionQuery(**q)
    predicted_smiles = predict_product_smiles(rq.reactants, rq.reagents)
    transformation = "Coupling-like transformation (heuristic, educational only)"
    terms = " ".join((rq.reactants + rq.reagents)[:4])
    precedents = search_crossref(terms)[:3]
    return {
        "allowed": True,
        "predicted_transformation": transformation,
        "predicted_product_smiles": predicted_smiles,
        "likely_yield_range": "40–85% (varies; literature-dependent)",
        "confidence": "low-to-moderate (heuristic)",
        "mechanism_outline": "Oxidative addition → transmetalation → reductive elimination (if Pd-catalyzed cross-coupling-like).",
        "side_products": ["homocoupling", "protonolysis"],
        "green_chemistry_notes": ["prefer bio-based solvents (2-MeTHF, CPME)", "room temp or mild heating when possible"],
        "precedents": precedents,
        "message": "Educational guidance. No stepwise protocols or hazardous instructions."
    }
