#!/usr/bin/env python3
import argparse
import json
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PROGRESS_FILE = ROOT / "data" / "progress.json"
MAX_PROGRESS_BYTES = 5 * 1024 * 1024


def normalize_progress(payload):
    if not isinstance(payload, dict):
        raise ValueError("Progress must be a JSON object")

    normalized = {}
    for paper_id, state in payload.items():
        if not isinstance(paper_id, str) or not isinstance(state, dict):
            raise ValueError("Invalid paper progress")
        read = state.get("read", False)
        note = state.get("note", "")
        if not isinstance(read, bool) or not isinstance(note, str):
            raise ValueError("Invalid paper progress")
        normalized[paper_id] = {"read": read, "note": note}
    return normalized


class PaperRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if urlsplit(self.path).path != "/api/progress":
            super().do_GET()
            return

        with self.server.progress_lock:
            if not PROGRESS_FILE.exists():
                self.send_json({})
                return
            try:
                payload = json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
                payload = normalize_progress(payload)
            except (OSError, ValueError, json.JSONDecodeError) as error:
                self.send_json({"error": f"Could not read progress: {error}"}, 500)
                return
        self.send_json(payload)

    def do_PUT(self):
        if urlsplit(self.path).path != "/api/progress":
            self.send_json({"error": "Not found"}, 404)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > MAX_PROGRESS_BYTES:
                raise ValueError("Invalid request size")
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            normalized = normalize_progress(payload)
        except (ValueError, UnicodeDecodeError, json.JSONDecodeError) as error:
            self.send_json({"error": str(error)}, 400)
            return

        temporary_file = PROGRESS_FILE.with_name(PROGRESS_FILE.name + ".tmp")
        try:
            with self.server.progress_lock:
                temporary_file.write_text(
                    json.dumps(normalized, ensure_ascii=False, indent=2) + "\n",
                    encoding="utf-8",
                )
                os.replace(temporary_file, PROGRESS_FILE)
        except OSError as error:
            self.send_json({"error": f"Could not save progress: {error}"}, 500)
            return

        self.send_response(204)
        self.end_headers()


class PaperServer(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address):
        super().__init__(address, PaperRequestHandler)
        self.progress_lock = threading.Lock()


def main():
    parser = argparse.ArgumentParser(description="Serve the DBMS Testing paper index")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()

    server = PaperServer(("127.0.0.1", args.port))
    print(f"Serving at http://127.0.0.1:{args.port}/index.html", flush=True)
    print(f"Reading progress: {PROGRESS_FILE}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
