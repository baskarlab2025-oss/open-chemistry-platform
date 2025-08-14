from __future__ import annotations
import json, urllib.parse, http.client
from typing import Dict, Any, List, Optional

def http_get(url: str, headers: Optional[Dict[str,str]] = None, timeout: int = 20) -> Dict[str, Any]:
    try:
        parsed = urllib.parse.urlparse(url)
        conn = http.client.HTTPSConnection(parsed.netloc, timeout=timeout) if parsed.scheme == "https" else http.client.HTTPConnection(parsed.netloc, timeout=timeout)
        path = parsed.path or "/"
        if parsed.query:
            path += "?" + parsed.query
        conn.request("GET", path, headers=headers or {})
        resp = conn.getresponse()
        data = resp.read()
        conn.close()
        return {"status": resp.status, "data": data.decode("utf-8", errors="ignore")}
    except Exception as e:
        return {"status": 0, "error": str(e), "data": ""}

def search_crossref(query: str, rows: int = 5) -> List[Dict[str, Any]]:
    url = f"https://api.crossref.org/works?query={urllib.parse.quote(query)}&rows={rows}"
    out = http_get(url)
    items: List[Dict[str, Any]] = []
    try:
        msg = json.loads(out.get("data","{}"))
        for it in msg.get("message", {}).get("items", []):
            items.append({
                "title": (it.get("title") or [""])[0],
                "doi": it.get("DOI"),
                "year": (it.get("issued", {}).get("date-parts") or [[None]])[0][0],
                "source": "Crossref",
                "url": it.get("URL"),
            })
    except Exception:
        pass
    return items
