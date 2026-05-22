from fastapi import FastAPI

app = FastAPI(title="Pipeline API")


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.get("/pipelines/parse")
def parse_pipeline(pipeline: str = ""):
    return {"status": "parsed"}
