"""Run the tests against a temporary loopback server."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import os, subprocess, sys, threading
from pathlib import Path
root=Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(root/'dist'))) as server:
 thread=threading.Thread(target=server.serve_forever,daemon=True)
 thread.start()
 try:
  env={**os.environ,'PREVIEW_URL':f'http://127.0.0.1:{server.server_port}/'}
  for script in ('test_stage.py','smoke.py'):
   subprocess.run([sys.executable,str(root/'tools'/script)],env=env,check=True)
 finally:
  server.shutdown()
