# pyrefly: ignore [missing-import]
import uvicorn
import os
import sys

if __name__ == "__main__":
    # Ensure current directory is in Python path
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    print("🚀 Starting Sahayak AI Backend Server on http://localhost:8000 ...")
    print("📖 Swagger API Docs available at http://localhost:8000/docs")
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
