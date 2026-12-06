
import { useState } from "react";

function ReservationForm({ food, onSubmit, onCancel }) {

    const [numUser, setNumUser] = useState('');
    const [foodQty, setFoodQty] = useState('');
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            numUser,
            foodQty,
            bookingDate,
            bookingTime
        });
    };

    if (!food) {
        return <h3 className="reservation-no-food">No food selected</h3>;
    }

    return (
        <div className="reservation-form-container">

            <div className="reservation-form-header">
                <span className="reservation-form-label">RL-CUBE</span>
                <h2>Food Reservation</h2>
                <p>Complete the details below to reserve your food.</p>
            </div>

            <div className="reservation-food-details">
                <div className="reservation-food-icon">🍽️</div>
                <div className="reservation-food-info">
                    <h3>{food.foodname}</h3>
                    <p>Category: {food.food_category}</p>
                    <p className="reservation-food-price">Price: ₹{food.price}</p>
                </div>
            </div>

            <form className="reservation-form" onSubmit={handleSubmit}>

                <div className="reservation-input-group">
                    <label>Number of Customers:</label>
                    <input
                        type="number"
                        min="1"
                        value={numUser}
                        onChange={e => setNumUser(e.target.value)}
                        placeholder="Enter number of customers"
                        required
                    />
                </div>

                <div className="reservation-input-group">
                    <label>Food Quantity:</label>
                    <input
                        type="number"
                        min="1"
                        value={foodQty}
                        onChange={e => setFoodQty(e.target.value)}
                        placeholder="Enter food quantity"
                        required
                    />
                </div>

                <div className="reservation-input-group">
                    <label>Booking Date:</label>
                    <input
                        type="date"
                        value={bookingDate}
                        onChange={e => setBookingDate(e.target.value)}
                        required
                    />
                </div>

                <div className="reservation-input-group">
                    <label>Booking Time:</label>
                    <input
                        type="time"
                        value={bookingTime}
                        onChange={e => setBookingTime(e.target.value)}
                        required
                    />
                </div>

                <div className="reservation-form-buttons">
                    <button className="reservation-submit-btn" type="submit">
                        Reserve Now
                    </button>

                    <button className="reservation-cancel-btn" type="button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>

            </form>

        </div>
    );
}

export default ReservationForm;
