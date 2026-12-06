from fastapi import APIRouter, Depends, HTTPException,Form
from sqlalchemy.orm import Session
from model import Admin,Food,ReservationDetails,Reserve
from database import get_db

router = APIRouter(tags=['Admin duty'])

#food add
@router.post('/foodID')
def add_food(admin_id: int = Form(...),foodname:str=Form(...),price:int=Form(...),food_category:str = Form(...),db:Session = Depends(get_db)):
    food_adding = Food(admin_id = admin_id,foodname = foodname, price = price,food_category= food_category )
    db.add(food_adding)
    db.commit()
    db.refresh(food_adding)
    return {'message':'Food is added'}



#food Remove
@router.delete('/food/{food_id}')
def food_delete(food_id:int,db:Session = Depends(get_db)):
    delete_food = db.query(Food).filter(Food.id == food_id).first()
    if not delete_food:
        raise HTTPException(status_code=404,detail='Enter correct details')
    db.delete(delete_food)
    db.commit()
    return {'message': 'Food deleted successfully'}



#view added food in home page
@router.get('/foodView')
def view_food(db: Session = Depends(get_db)):
    foods = db.query(Food).all()

    return foods


#view the reserved seats like who are reserved 
# View reserved seats and customer details
@router.get('/foodRes/{reserve_id}')
def res_details(reserve_id: int, db: Session = Depends(get_db)):
    detail_res = db.query(ReservationDetails).join(Reserve).filter(Reserve.id == reserve_id).all()
    result = []
    for i in detail_res:
        result.append({
            'id': i.id,
            'Name': i.food_detail.foodname,
            'Price': i.food_detail.price,
            'Category': i.food_detail.food_category,
            'Customer': i.reserve_detail.user_reserving.username,
            'Number of Customer': i.reserve_detail.number_user,
            'Food Quantity': i.food_qty,
            'Date': i.reserve_detail.date,
            'Time': i.reserve_detail.time
        })
    return result