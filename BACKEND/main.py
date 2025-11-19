from fastapi import FastAPI
from pydantic import BaseModel
import mysql.connector
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS → Permite conectarte desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="mochas_blossom"
    )

"-----------------------------------------------------------------Iniciar sesion---------------------------------------------------------------------------"
class Usuario(BaseModel):
    email: str
    passwordd: str

@app.post("/iniciar")
def iniciar_usuario(data: Usuario):
    db = conectar()
    cursor = db.cursor()

    sql = "INSERT INTO ini_sesi (email, passwordd) VALUES (%s, %s)"
    cursor.execute(sql, (data.email, data.passwordd))

    db.commit()
    cursor.close()
    db.close()
    return {"mensaje": "Usuario registrado correctamente"}


"--------------------------------Registrarse--------------------------------"
class registro(BaseModel):
    Usuario: str
    email: str
    passwordd: str

@app.post("/registrar")
def registrarse(data: Usuario):
    db = conectar()
    cursor = db.cursor()

    sql = "INSERT INTO regis (usuario, email, passwordd) VALUES (%s, %s, %s)"
    cursor.execute(sql, (data.usuario, data.email, data.passwordd))

    db.commit()
    cursor.close()
    db.close()
    return {"mensaje": "Usuario registrado correctamente"}
    
