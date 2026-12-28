"""
Portfolio launcher.
Serves the FastAPI app on http://127.0.0.1:8001 (port 8000 is often taken by Docker Desktop).
Override with the PORT environment variable, e.g. in PowerShell:  $env:PORT=9000; python run.py
"""

import os

import uvicorn

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8001"))
    print("=" * 60)
    print(f"Portfolio running at: http://127.0.0.1:{port}")
    print(f"API docs:             http://127.0.0.1:{port}/docs")
    print("=" * 60)
    uvicorn.run("app.main:app", host="127.0.0.1", port=port, reload=True)
