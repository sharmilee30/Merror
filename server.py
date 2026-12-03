import http.server,socketserver,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-store, max-age=0');super().end_headers()
socketserver.TCPServer.allow_reuse_address=True
with socketserver.TCPServer(('',5173),H) as s:
    print('MERROR running at http://localhost:5173');s.serve_forever()
