from fastapi import FastAPI
from database import base , engine
from fastapi.middleware.cors import CORSMiddleware
from router import auth_router, reserving_router,admin_update_router

base.metadata.create_all(bind= engine)

app =FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:3000'],
    allow_credentials= True,
    allow_methods= ['*'],
    allow_headers=['*'],
)

app.include_router(auth_router.router,prefix="/api")
app.include_router(reserving_router.router,prefix="/api")
app.include_router(admin_update_router.router,prefix="/api")

@app.get("/")
def root():
    return {"message": "API is running"}