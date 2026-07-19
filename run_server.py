import http.server
import socketserver
import os
import sys

PORT = 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable cache for easier development and testing
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"\n==================================================================")
    print(f"StadiumSense AI Showcase Server Initialized successfully!")
    print(f"Please open this address in your web browser:")
    print(f"--> http://localhost:{PORT} <--")
    print(f"==================================================================\n")
    print("Press Ctrl+C to terminate the local server.")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down showcase server. Goodbye!")
        sys.exit(0)
