#!/usr/bin/env python3
import json
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "data" / "papers.js"

SEEDS = [
    ("W1556422040", "VLDB", "A", ["Differential Testing", "SQL"], "conference"),
    ("10.1109/TKDE.2006.190", "TKDE", "A", ["Test Generation", "Cardinality"], "journal"),
    ("10.1007/s00778-009-0157-y", "VLDB Journal", "A", ["Test Generation", "SQL"], "journal"),
    ("10.14778/1687627.1687739", "VLDB", "A", ["Optimizer", "Cardinality"], "conference"),
    ("10.1145/1858996.1859063", "ASE", "A", ["Test Generation", "SQL"], "conference"),
    ("10.1109/ICST.2011.21", "ICST", "C", ["Test Generation", "Constraints"], "conference"),
    ("10.14778/3357377.3357382", "VLDB", "A", ["Performance", "Regression"], "conference"),
    ("W2999082198", "OSDI", "A", ["Logic Bugs", "PQS"], "conference"),
    ("10.1145/3368089.3409710", "FSE", "A", ["Logic Bugs", "NoREC"], "conference"),
    ("10.1145/3428279", "OOPSLA", "A", ["Logic Bugs", "TLP"], "conference"),
    ("10.1145/3372297.3417260", "CCS", "A", ["Fuzzing", "Coverage"], "conference"),
    ("10.14778/3430915.3430918", "VLDB", "A", ["Transactions", "Isolation"], "conference"),
    ("10.1145/3468264.3468573", "FSE", "A", ["Metamorphic Testing", "Datalog"], "conference"),
    ("10.1109/ICSE-SEIP52600.2021.00042", "ICSE-SEIP", None, ["Fuzzing", "Industry"], "conference"),
    ("10.1145/3510003.3510093", "ICSE", "A", ["Performance", "AMOEBA"], "conference"),
    ("W7242711720", "USENIX Security", "A", ["Logic Bugs", "SQLRight"], "conference"),
    ("10.1145/3551349.3560431", "ASE", "A", ["Fuzzing", "Griffin"], "conference"),
    ("10.1145/3533767.3534364", "ISSTA", "B", ["Time Series", "Fuzzing"], "conference"),
    ("10.1145/3533767.3534409", "ISSTA", "B", ["Graph DB", "Differential Testing"], "conference"),
    ("10.1145/3551349.3556924", "ASE", "A", ["Transactions", "Differential Testing"], "conference"),
    ("10.1109/ICSE48619.2023.00174", "ICSE", "A", ["Fuzzing", "Query Plans"], "conference"),
    ("10.1109/ICSE48619.2023.00175", "ICSE", "A", ["Differential Testing", "Query Execution"], "conference"),
    ("10.1145/3588909", "SIGMOD", "A", ["Logic Bugs", "Join Optimizer"], "conference"),
    ("W7242730557", "USENIX Security", "A", ["Fuzzing", "DynSQL"], "conference"),
    ("10.14778/3636218.3636236", "VLDB", "A", ["Graph DB", "Metamorphic Testing"], "conference"),
    ("10.1145/3597926.3598044", "ISSTA", "B", ["Graph DB", "Query Partitioning"], "conference"),
    ("10.1145/3597926.3598046", "ISSTA", "B", ["Graph DB", "GDsmith"], "conference"),
    ("10.1145/3639449", "ACM Queue", None, ["Survey", "Test Oracles"], "magazine"),
    ("10.1145/3654991", "SIGMOD", "A", ["Query Plans", "DQP"], "conference"),
    ("10.14778/3712221.3712247", "VLDB", "A", ["SQL Semantics", "Conformance"], "conference"),
    ("10.14778/3659437.3659445", "VLDB", "A", ["Logic Bugs", "Metadata"], "conference"),
    ("10.1145/3597503.3639207", "ICSE", "A", ["Transactions", "Empirical Study"], "conference"),
    ("10.1145/3597503.3639076", "ICSE", "A", ["Performance", "Cardinality"], "conference"),
    ("10.1145/3597503.3639112", "ICSE", "A", ["Metamorphic Testing", "Configuration"], "conference"),
    ("10.1145/3597503.3639210", "ICSE", "A", ["Fuzzing", "Seed Transfer"], "conference"),
    ("10.1145/3698810", "SIGMOD", "A", ["Spatial DB", "Metamorphic Testing"], "conference"),
    ("10.1145/3597503.3623307", "ICSE", "A", ["Graph DB", "Metamorphic Testing"], "conference"),
    ("W7242733079", "USENIX Security", "A", ["Fuzzing", "SQL Dialects"], "conference"),
    ("10.1145/3650212.3680318", "ISSTA", "B", ["Transactions", "Workload Generation"], "conference"),
    ("10.1145/3698829", "SIGMOD", "A", ["Test Suites", "Reuse"], "conference"),
    ("10.1145/3650212.3680392", "ISSTA", "B", ["Graph DB", "Query Disassembling"], "conference"),
    ("10.1145/3650212.3680311", "ISSTA", "B", ["Graph DB", "Test Oracles"], "conference"),
    ("10.1145/3709674", "SIGMOD", "A", ["Logic Bugs", "Constant Optimization"], "conference"),
    ("10.14778/3734839.3734861", "VLDB", "A", ["Logic Bugs", "Schema"], "conference"),
    ("10.1145/3769779", "SIGMOD", "A", ["Logic Bugs", "Equivalent Data"], "conference"),
    ("10.1109/ASE63991.2025.00151", "ASE", "A", ["Fuzzing", "Query Rewriter"], "conference"),
    ("10.1109/ICDE65448.2025.00298", "ICDE", "A", ["Transactions", "Isolation"], "conference"),
    ("10.1145/3769828", "SIGMOD", "A", ["Logic Bugs", "Join Implementation"], "conference"),
    ("10.1109/ICSE55347.2025.00001", "ICSE", "A", ["Differential Testing", "Storage Engines"], "conference"),
    ("10.1145/3764583", "TODS", "A", ["Logic Bugs", "Query Optimizer"], "journal"),
    ("10.1145/3749186", "SIGMOD", "A", ["Graph DB", "Test Generation"], "conference"),
    ("10.1145/3728908", "ISSTA", "B", ["Metamorphic Testing", "SQL Dialects"], "conference"),
    ("10.1145/3728953", "ISSTA", "B", ["Transactions", "Isolation"], "conference"),
    ("10.48550/arXiv.2501.01236", "arXiv", None, ["Differential Testing", "Emerging DB"], "preprint"),
    ("10.48550/arXiv.2511.17377", "arXiv", None, ["Transactions", "Logic Bugs"], "preprint"),
    ("10.1145/3779212.3790215", "ASPLOS", "A", ["Test Generation", "Scalability"], "conference"),
    ("10.1145/3837097", "SIGMOD", "A", ["LLM", "Test Generation"], "conference"),
    ("10.1145/3786673", "SIGMOD", "A", ["Distributed DB", "Differential Testing"], "conference"),
    ("10.1109/ICDE65706.2026.00224", "ICDE", "A", ["Logic Bugs", "Join Optimizer"], "conference"),
    ("10.1145/3802017", "SIGMOD", "A", ["LLM", "Test Oracles"], "conference"),
    ("10.14778/3849423.3849431", "VLDB", "A", ["Distributed DB", "Test Generation"], "conference"),
    ("10.1145/3803437.3806405", "FSE", "A", ["Fuzzing", "SQL Dialects"], "conference"),
    ("10.1145/3832783.3834498", "ASE", "A", ["LLM", "Fuzzing"], "conference"),
    ("10.1145/3797134", "FSE", "A", ["Emerging DB", "Clause Mapping"], "conference"),
    ("10.14722/ndss.2026.240198", "NDSS", "A", ["Fuzzing", "Test Generation"], "conference"),
    ("10.1145/3799227", "ACM Computing Surveys", "A", ["Survey", "Fuzzing"], "journal"),
    ("10.1145/3802036", "SIGMOD", "A", ["Logic Bugs", "Join Optimizer"], "conference"),
    ("10.1145/3839476", "OOPSLA", "A", ["LLM", "Fuzzing"], "conference"),
    ("10.14778/3797919.3797928", "VLDB", "A", ["Graph DB", "Test Generation"], "conference"),
    ("10.1145/3832092", "ISSTA", "B", ["Distributed DB", "Pushdown"], "conference"),
    ("10.48550/arXiv.2604.03024", "arXiv", None, ["LLM", "Bug Repository"], "preprint"),
    ("10.48550/arXiv.2611.07739", "arXiv", None, ["Logic Bugs", "Bug Fixes"], "preprint"),
]

URL_OVERRIDES = {
    "W2999082198": "https://www.usenix.org/conference/osdi20/presentation/rigger",
    "W7242711720": "https://www.usenix.org/conference/usenixsecurity22/presentation/liang",
}


def fetch_json(url):
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "DBMSTestingAtlas/1.0 (academic paper index)"},
    )
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=45) as response:
                return json.load(response)
        except (urllib.error.URLError, TimeoutError):
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)


def openalex_id(seed):
    if seed.startswith("W"):
        return seed
    return "https://doi.org/" + seed


def get_paper(seed, venue, ccf, topics, kind):
    url = "https://api.openalex.org/works/" + urllib.parse.quote(openalex_id(seed), safe=":/")
    work = fetch_json(url)
    primary = work.get("primary_location") or {}
    doi = work.get("doi")
    paper_url = URL_OVERRIDES.get(seed) or primary.get("landing_page_url") or doi or work["id"]
    if seed.startswith("10.48550/"):
        paper_url = "https://arxiv.org/abs/" + seed.split("arXiv.", 1)[1].lower()
    return {
        "id": work["id"].rsplit("/", 1)[-1],
        "title": work["title"],
        "authors": [a["author"]["display_name"] for a in work.get("authorships", [])],
        "year": work["publication_year"],
        "venue": venue,
        "ccf": ccf,
        "kind": kind,
        "topics": topics,
        "doi": doi,
        "url": paper_url,
        "source": work["id"],
    }


def main():
    papers = []
    for index, seed in enumerate(SEEDS, 1):
        print(f"[{index:02d}/{len(SEEDS)}] {seed[1]}: {seed[0]}", flush=True)
        papers.append(get_paper(*seed))
        time.sleep(0.12)
    papers.sort(key=lambda paper: (-paper["year"], paper["title"].lower()))
    payload = json.dumps(papers, ensure_ascii=False, indent=2)
    OUTPUT.write_text("const papers = " + payload + ";\n", encoding="utf-8")
    print(f"Wrote {len(papers)} papers to {OUTPUT}")


if __name__ == "__main__":
    main()
