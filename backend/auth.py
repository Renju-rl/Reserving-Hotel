import bcrypt
from model import User
from fastapi import Request
from sqlalchemy.orm import Session

def password_hashing(password : str) -> str:
    bytes_password = password.encode('utf-8')
    if len(bytes_password)>72:
        bytes_password = bytes_password[:72]
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(bytes_password,salt).decode('utf-8')

def varify_password(plain_password:str,hashed_password:str)-> bool:
    login_psw = plain_password.encode('utf-8')
    if len(login_psw)>72:
        login_psw = login_psw[:72]
    return bcrypt.checkpw(login_psw,hashed_password.encode('utf-8'))

def get_current_user(request:Request, db:Session):
    user_id = request.cookies.get('user_id')

    if not user_id:
        return None
    try:
        return db.query(User).filter(User.id == int(user_id)).first()
    except ValueError():
        return None