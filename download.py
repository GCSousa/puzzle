import urllib.request
import json

urls = [
    "https://raw.githubusercontent.com/dmarchuk/polyomino-puzzle-solver/main/src/pieces.ts",
    "https://raw.githubusercontent.com/mandulaj/Puzzle-A-Day-Solver/master/shapes.py",
    "https://raw.githubusercontent.com/keiichiw/a-puzzle-a-day-solver/main/src/piece.rs",
    "https://raw.githubusercontent.com/HanzFelix/polyomino-solver/master/src/pieces.js"
]

for url in urls:
    try:
        req = urllib.request.Request(url)
        with urllib.request.urlopen(req) as response:
            content = response.read().decode('utf-8')
            print(f"--- SUCCESS: {url} ---")
            print(content[:500])
            break
    except Exception as e:
        print(f"Failed {url}: {e}")
