import os
from dotenv import load_dotenv
from database import sessionlocal
from model import Admin
from auth import password_hashing

load_dotenv()

ownername = os.getenv('ownername')
ownerpassword = os.getenv('ownerpassword')

db = sessionlocal()

existing_admin = db.query(Admin).filter(
    Admin.admin_name == ownername
).first()

if not existing_admin:
    hashed_password = password_hashing(ownerpassword)

    new_admin = Admin(
        admin_name=ownername,
        admin_password=hashed_password
    )

    db.add(new_admin)
    db.commit()

    print("Admin created successfully!")
else:
    print("Admin already exists!")

db.close()