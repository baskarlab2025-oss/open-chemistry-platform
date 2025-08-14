from __future__ import annotations
import io, base64
try:
    from rdkit import Chem
    from rdkit.Chem import Draw
except Exception:
    Chem = None; Draw = None

def draw_reaction_png(reactant_smiles: str, product_smiles: str, width: int = 800, height: int = 300) -> bytes:
    if Chem is None or Draw is None:
        # 1x1 PNG
        return base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axomrEAAAAASUVORK5CYII=")
    try:
        r = [Chem.MolFromSmiles(s) for s in reactant_smiles.split('.') if s]
        p = Chem.MolFromSmiles(product_smiles) if product_smiles else None
        mols = (r + [p] if p else r)[:4]
        legends = ["R1","R2","P"] if p else ["R1","R2"]
        img = Draw.MolsToGridImage(mols, molsPerRow=2, subImgSize=(int(width/2), height), legends=legends[:len(mols)])
        buf = io.BytesIO(); img.save(buf, format="PNG"); return buf.getvalue()
    except Exception:
        return base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/axomrEAAAAASUVORK5CYII=")
