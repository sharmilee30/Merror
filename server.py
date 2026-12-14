import http.server,socketserver,os,json,subprocess,urllib.parse
os.chdir(os.path.dirname(os.path.abspath(__file__)))
# Secrets for local testing live in .env (ignored by Git), one NAME=value per line.
def env():
    e=dict(os.environ)
    if os.path.exists('.env'):
        for line in open('.env'):
            k,sep,v=line.strip().partition('=')
            if sep and not k.startswith('#'): e[k]=v.strip()
    return e
# Runs a file from netlify/functions the way Netlify would (needs Node 18+).
FUNCTIONS=('stylist','news','article-image')
RUN="let b='';process.stdin.on('data',d=>b+=d).on('end',async()=>{const e=JSON.parse(b);const r=await require('./netlify/functions/'+e.fn+'.js').handler(e);process.stdout.write(JSON.stringify(r),()=>process.exit(0))})"
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        # never serve hidden files such as .env or .git
        if '/.' in self.translate_path(self.path)[len(os.getcwd()):]:
            self.send_error(404);return None
        return super().send_head()
    def run_function(self,method,body=''):
        u=urllib.parse.urlsplit(self.path)
        fn=u.path.removeprefix('/.netlify/functions/')
        if fn not in FUNCTIONS: return self.send_error(404)
        event={'fn':fn,'httpMethod':method,'body':body,'headers':{},'queryStringParameters':dict(urllib.parse.parse_qsl(u.query))}
        out=subprocess.run(['node','-e',RUN],input=json.dumps(event).encode(),capture_output=True,env=env(),timeout=60)
        if out.stderr: print(out.stderr.decode())
        try: r=json.loads(out.stdout)
        except ValueError: return self.send_error(502,'Function failed')
        data=r.get('body','').encode()
        self.send_response(r['statusCode'])
        self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(data)));self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        if self.path.startswith('/.netlify/functions/'): return self.run_function('GET')
        super().do_GET()
    def do_POST(self):
        if not self.path.startswith('/.netlify/functions/'): return self.send_error(501,'Only works on the live site')
        n=int(self.headers.get('Content-Length') or 0)
        if n>6_000_000: return self.send_error(413)
        self.run_function('POST',self.rfile.read(n).decode())
socketserver.ThreadingTCPServer.allow_reuse_address=True
with socketserver.ThreadingTCPServer(('127.0.0.1',5173),H) as s:
    print('MERROR running at http://localhost:5173');s.serve_forever()
