function Reservation({ Reserv, onDelete, onBuy }) {

    const handleBuy = (food) => {
        const buyDetails = {
            ...food,
            quantity: food.quantity,
            totalPrice: food.totalPrice
        };

        onBuy(buyDetails);
    };

    return (
        <div className="reservation-container">

            <h2 className="reservation-title">My Reservations</h2>

            <div className="reservation-list">

                {(Array.isArray(Reserv) ? Reserv : []).length === 0 ? (

                    <p className="empty-reservation">
                        No reservations found.
                    </p>

                ) : (

                    Reserv.map(food => (

                        <div className="reservation-card" key={food.id}>

                            <div className="reservation-card-header">

                                <h3 className="reservation-food-name">
                                    {food.foodname}
                                </h3>

                                <span className="reservation-category">
                                    {food.food_category}
                                </span>

                            </div>

                            <div className="reservation-details">

                                <p>
                                    <span>Customer:</span>
                                    {food.customer}
                                </p>

                                <p>
                                    <span>Number of Customers:</span>
                                    {food.numberOfCustomers}
                                </p>

                                <p>
                                    <span>Booking Date:</span>
                                    {food.date}
                                </p>

                                <p>
                                    <span>Booking Time:</span>
                                    {food.time}
                                </p>

                                <p>
                                    <span>Price:</span>
                                    ₹{food.price}
                                </p>

                                <p>
                                    <span>Food Quantity:</span>
                                    {food.quantity}
                                </p>

                                <p className="reservation-total">
                                    <span>Total Price:</span>
                                    ₹{food.totalPrice}
                                </p>

                            </div>

                            <div className="reservation-actions">

                                <button
                                    className="reservation-remove-btn"
                                    onClick={() => onDelete(food.id)}
                                >
                                    Remove
                                </button>

                                <button
                                    className="reservation-buy-btn"
                                    onClick={() => handleBuy(food)}
                                >
                                    Buy
                                </button>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default Reservation;


// function Reservation({ Reserv, onDelete, onBuy }) {

//     const handleBuy = (food) => {

//         const buyDetails = {
//             ...food,
//             quantity: food.quantity,
//             totalPrice: food.price * food.quantity
//         };

//         onBuy(buyDetails);
//     };

//     return (
//         <div className="reservation-container">

//             <h2 className="reservation-title">My Reservations</h2>

//             <div className="reservation-list">

//                 {Reserv.length === 0 ? (

//                     <p className="empty-reservation">
//                         No reservations found.
//                     </p>

//                 ) : (

//                     Reserv.map(food => (

//                         <div className="reservation-card" key={food.id}>

//                             <div className="reservation-card-header">

//                                 <h3 className="reservation-food-name">
//                                     {food.foodname}
//                                 </h3>

//                                 <span className="reservation-category">
//                                     {food.food_category}
//                                 </span>

//                             </div>

//                             <div className="reservation-details">

//                                 <p>
//                                     <span>Price:</span>
//                                     ₹{food.price}
//                                 </p>

//                                 <p>
//                                     <span>Quantity:</span>
//                                     {food.quantity}
//                                 </p>

//                                 <p className="reservation-total">
//                                     <span>Total Price:</span>
//                                     ₹{food.price * food.quantity}
//                                 </p>

//                             </div>

//                             <div className="reservation-actions">

//                                 <button
//                                     className="reservation-remove-btn"
//                                     onClick={() => onDelete(food.id)}
//                                 >
//                                     Remove
//                                 </button>

//                                 <button
//                                     className="reservation-buy-btn"
//                                     onClick={() => handleBuy(food)}
//                                 >
//                                     Buy
//                                 </button>

//                             </div>

//                         </div>

//                     ))

//                 )}

//             </div>

//         </div>
//     );
// }

// export default Reservation;