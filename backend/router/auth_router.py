from fastapi import Depends,Form, HTTPException, APIRouter                                                                      
from sqlalchemy.orm import Session                                                                                              
from auth import varify_password, password_hashing                                                                              
from database import get_db                                                                                                     
from model import User , Admin                                                                            

router = APIRouter(tags=["Auth"])

@router.post('/register')
def register_user(username:str= Form(...),email:str=Form(...),ph_number:int= Form(...),password:str=Form(...),
                  db:Session=Depends(get_db)):
    existing_user = db.query(User).filter((User.username == username.strip())| (User.email == email.strip())).first()
    if existing_user:
        raise HTTPException(status_code=400,detail='User is already taken')
    user_new = User(username=username.strip(),email=email.strip(),Phonenumber=ph_number,hash_password=password_hashing(password))
    db.add(user_new)
    db.commit()
    db.refresh(user_new)
    return {'message':'User Register Successfuly'}

@router.post('/login')
def login_user(username: str = Form(...),password: str = Form(...),db: Session = Depends(get_db)):
    # Check Admin
    check_admin = db.query(Admin).filter(Admin.admin_name == username.strip()).first()

    if check_admin and varify_password(password, check_admin.admin_password):
        return {
            'message': 'Admin Login Successful',
            'role': 'admin',
            'admin_id': check_admin.id
        }

    # Check User
    check_user = db.query(User).filter(User.username == username.strip()).first()

    if check_user and varify_password(password, check_user.hash_password):
        return {
            'message': 'User Login Successful',
            'role': 'user',
            'user_id': check_user.id,
            'username': check_user.username
        }

    raise HTTPException(status_code=401, detail='Invalid username or password')