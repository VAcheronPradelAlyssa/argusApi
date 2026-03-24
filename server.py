#!/usr/bin/env python3
"""
ArgusTest - Serveur web pour récupérateur d'informations véhicules
Injecte le token API L'Argus dans le HTML depuis les variables d'environnement
"""

import os
import sys
from http.server import SimpleHTTPRequestHandler
from socketserver import TCPServer
from pathlib import Path

PORT = int(os.getenv('PORT', '8000'))
API_TOKEN = os.getenv('API_TOKEN', '')

if not API_TOKEN:
    print("⚠️  Avertissement : API_TOKEN non défini.")
    print("   Définissez la variable d'environnement API_TOKEN avant de lancer le serveur.")
    print("   Exemple : export API_TOKEN='votre-jwt-token'")
    print()

class AppHandler(SimpleHTTPRequestHandler):
    """Handler personnalisé pour servir les fichiers et injecter la config"""

    def do_GET(self):
        # Servir index.html avec injection du token
        if self.path in ('/', '/index.html'):
            try:
                index_path = Path(__file__).parent / 'index.html'
                with open(index_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # Injecter le token dans le HTML
                content = content.replace('{{API_TOKEN}}', API_TOKEN)
                
                self.send_response(200)
                self.send_header('Content-type', 'text/html; charset=utf-8')
                self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(content.encode('utf-8'))
                return
            except Exception as e:
                print(f"Erreur serveur: {e}")
                self.send_error(500)
                return

        # Sinon, servir normalement les autres fichiers
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def log_message(self, format, *args):
        """Logs personnalisés"""
        print(f"[{self.log_date_time_string()}] {format % args}")

if __name__ == '__main__':
    with TCPServer(('', PORT), AppHandler) as httpd:
        print(f"🚀 ArgusTest Server démarré")
        print(f"📍 http://localhost:{PORT}")
        print(f"🔌 API L'Argus: {'✅ Configuré' if API_TOKEN else '❌ Non configuré'}")
        print()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n✋ Serveur arrêté")
