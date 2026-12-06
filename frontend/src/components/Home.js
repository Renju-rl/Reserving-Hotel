import { useState, useEffect } from "react";
import { Button, Card, Col, Row } from 'react-bootstrap'


function Home({onReserve}){
    const [foods,setFoods] =useState([])

    useEffect(()=>{
        fetch("http://127.0.0.1:8000/api/foodView")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch food details");}
                return response.json();
                })
        .then(data => setFoods(data))
        .catch(error => console.log(error));
    },[]);
    return(
        <div className="home-container">
            <h2 className="home-title"><b>WELCOME TO RL-CUBE</b></h2>
            <p className="home-subtitle">Make Your life and Taste Perfect</p>
            <h3 className="food-heading"><b><u>DISCOVER OUR MENU</u></b></h3>
            <Row className="food-row">
                {foods.map((food)=>(
                    <Col md={4} lg={3} key={food.id} className="food-col">
                        <Card className="food-card">
                            <Card.Body className="food-card-body">
                                <Card.Title className="food-title">{food.foodname}</Card.Title>
                                <Card.Text className="food-category">Category:{food.food_category}</Card.Text>
                                <Card.Text className="food-price">Price: ₹{food.price}</Card.Text>
                                <Button className="reserve-btn" onClick={() => onReserve(food)}>Reserve Seat</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    )
}
export default Home;