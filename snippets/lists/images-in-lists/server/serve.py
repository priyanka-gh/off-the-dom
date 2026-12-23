# Serves this folder on port 8090 and logs every request, so the chapter can
# show how often the phone asked for the photo.
#   python3 serve.py
import http.server, functools, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print('request:', fmt % args, flush=True)
http.server.ThreadingHTTPServer(('127.0.0.1', 8090), H).serve_forever()
