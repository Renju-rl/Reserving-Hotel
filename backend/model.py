from sqlalchemy import Integer, String, Column, ForeignKey, Boolean,Date, Time
from database import base
from sqlalchemy.orm import relationship

class User(base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), nullable=False , index=True)
    email = Column(String(200),index=True, nullable=False)
    Phonenumber = Column(String(15), index=True, nullable=False)
    hash_password = Column(String(100),nullable=False)

    book_seat = relationship('Reserve',back_populates='user_reserving')


class Admin(base):
    __tablename__ = 'admin'

    id = Column(Integer,index=True,primary_key=True)
    admin_name = Column(String(100),nullable=False,index=True)
    admin_password = Column(String(100),nullable=False,index=True)

    admin_food = relationship('Food',back_populates='food_update')
    

class Food(base):
    __tablename__ = 'food'

    id = Column(Integer, index=True, primary_key=True)
    foodname = Column(String(100),nullable=False,index=True)
    price = Column(Integer, index = True, nullable= False)
    food_category = Column(String(100),index= True, nullable=False)
    admin_id = Column(Integer,ForeignKey('admin.id'),nullable=False)

    seat_book = relationship('Reserve',back_populates='food_reserving')
    food_update = relationship('Admin',back_populates='admin_food')


class Reserve(base):
    __tablename__ = 'reserve'

    id = Column(Integer,index=True,primary_key=True)
    number_user = Column(Integer, nullable=False,index=True)
    Food_quantity = Column(Integer,nullable=False,index= True)
    date = Column(Date,nullable=False,index=True)
    time = Column(Time,nullable=False,index=True)
    user_id = Column(Integer,ForeignKey('users.id'),nullable=False)
    food_id = Column(Integer,ForeignKey('food.id'),nullable=False)

    user_reserving = relationship('User',back_populates='book_seat')
    food_reserving = relationship('Food',back_populates='seat_book')
    reservation_items = relationship('ReservationDetails',back_populates='reserve_detail')
    # res_check = relationship('Admin',back_populates='check_reservation')


#to store multiple food items
class ReservationDetails(base):
    __tablename__ = 'reservation_details'

    id = Column(Integer, primary_key=True, index=True)
    reserve_id = Column(Integer, ForeignKey('reserve.id'))
    food_id = Column(Integer, ForeignKey('food.id'))
    food_qty = Column(Integer, nullable=False)
    food_detail = relationship('Food')
    reserve_detail = relationship('Reserve',back_populates='reservation_items')
    