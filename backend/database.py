from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker,declarative_base

sql_db = 'sqlite:///./hotel.db'

engine = create_engine(sql_db,connect_args={'check_same_thread':False})

sessionlocal = sessionmaker(autocommit = False, autoflush= False , bind=engine)

base = declarative_base()

def get_db():
    db = sessionlocal()
    try:
        yield db
    finally:
        db.close()