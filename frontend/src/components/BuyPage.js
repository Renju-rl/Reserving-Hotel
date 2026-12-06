// function BuyPage({ Buy, onCancel, onConfirm }) {

//     if (!Buy) {
//         return <h3>No food selected</h3>;
//     }

//     return (
//         <div>

//             <h2>Purchase Details</h2>

//             <div>

//                 <h3>{Buy.foodname}</h3>

//                 <p>Price: ₹{Buy.price}</p>

//                 <p>Category: {Buy.food_category}</p>

//                 <p>Quantity: {Buy.quantity}</p>

//                 <h3>Total Price: ₹{Buy.totalPrice}</h3>

//             </div>

//             <button onClick={onCancel}>
//                 Cancel
//             </button>

//             <button onClick={onConfirm}>
//                 Confirm
//             </button>

//         </div>
//     );
// }

// export default BuyPage;



function BuyPage({ Buy, onCancel, onConfirm }) {

    if (!Buy) {
        return <h3>No food selected</h3>;
    }

    return (
        <div className="buy-page-container">

            <div className="buy-page-card">

                <h2 className="buy-page-title">
                    Purchase Details
                </h2>

                <div className="buy-food-details">

                    <h3>{Buy.foodname}</h3>

                    <p>
                        <span>Category:</span>
                        {Buy.food_category}
                    </p>

                    <p>
                        <span>Price:</span>
                        ₹{Buy.price}
                    </p>

                    <p>
                        <span>Quantity:</span>
                        {Buy.quantity}
                    </p>

                    <div className="buy-total">
                        <span>Total Price:</span>
                        ₹{Buy.totalPrice}
                    </div>

                </div>

                <div className="buy-page-actions">

                    <button
                        className="buy-cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className="buy-confirm-btn"
                        onClick={onConfirm}
                    >
                        Confirm Purchase
                    </button>

                </div>

            </div>

        </div>
    );
}

export default BuyPage;