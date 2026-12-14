"""Preview only the same four static files that GitHub Pages publishes."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PUBLIC = {'/index.html', '/app.js', '/styles.css', '/data/papers.js'}


class Preview(SimpleHTTPRequestHandler):
    def send_head(self):
        path = urlsplit(self.path).path
        if path == '/':
            path = '/index.html'
        if path not in PUBLIC:
            self.send_error(404)
            return None
        self.path = path
        return super().send_head()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8000)
    port = parser.parse_args().port
    with ThreadingHTTPServer(('127.0.0.1', port), Preview) as server:
        print(f'http://127.0.0.1:{port}/', flush=True)
        server.serve_forever()
