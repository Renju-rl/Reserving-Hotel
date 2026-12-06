import { useState } from "react";

function CartPage({ food, onConfirm, onCancel }) {

    const [numUser, setNumUser] = useState(1);
    const [foodQty, setFoodQty] = useState(1);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        onConfirm({
            numUser,
            foodQty,
            bookingDate,
            bookingTime
        });
    };

    if (!food) {
        return <h3>No food selected</h3>;
    }

    return (
        <div className="cart-page-container">

            <div className="cart-page-card">

                <h2>Reserve Food</h2>

                <div className="cart-food-details">
                    <h3>{food.foodname}</h3>
                    <p>Category: {food.food_category}</p>
                    <p>Price: ₹{food.price}</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="cart-form-group">
                        <label>Number of Customers</label>
                        <input
                            type="number"
                            min="1"
                            value={numUser}
                            onChange={e => setNumUser(e.target.value)}
                            required
                        />
                    </div>

                    <div className="cart-form-group">
                        <label>Food Quantity</label>
                        <input
                            type="number"
                            min="1"
                            value={foodQty}
                            onChange={e => setFoodQty(e.target.value)}
                            required
                        />
                    </div>

                    <div className="cart-form-group">
                        <label>Booking Date</label>
                        <input
                            type="date"
                            value={bookingDate}
                            onChange={e => setBookingDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            required
                        />
                    </div>

                    <div className="cart-form-group">
                        <label>Booking Time</label>
                        <input
                            type="time"
                            value={bookingTime}
                            onChange={e => setBookingTime(e.target.value)}
                            required
                        />
                    </div>

                    <div className="cart-form-actions">

                        <button type="submit" className="cart-confirm-btn">
                            Confirm Reservation
                        </button>

                        <button
                            type="button"
                            className="cart-cancel-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default CartPage;