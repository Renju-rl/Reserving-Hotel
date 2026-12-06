// function NavBar({user,admin,onlogout,onHome,onReservation,onUpdate,toBuy}){
//     return (
//     <nav className="navbar-container">
//         <h2 className="navbar-logo">RL-CUBE</h2>
//         {admin &&(
//             <>
//             <span className="navbar-welcome">HELLO,Admin</span>
//             <div className="navbar-links">
//                 <button className="navbar-btn" onClick={onHome}>Home</button>
//                 <button className="navbar-btn" onClick={onlogout}>LogOut</button>
//                 <button className="navbar-btn" onClick={onReservation}>Resservation</button>
//                 <button className="navbar-btn" onClick={onUpdate}>Update</button>
//             </div>
//             </>
//         )}

//         {user &&(
//             <>
//             <span className="navbar-welcome">HELLO,{user.username}</span>
//             <div className="navbar-links">
//                 <button className="navbar-btn" onClick={onHome}>Home</button>
//                 <button className="navbar-btn" onClick={toBuy}>Cart</button>
//                 <button className="navbar-btn" onClick={onReservation}>Resservation</button>
//                 <button className="navbar-btn" onClick={onlogout}>LogOut</button>
                
//             </div>
//             </>
//         )}
        
//     </nav>
//   );

// }
// export default NavBar;




function NavBar({
    user,
    admin,
    onlogout,
    onHome,
    onReservation,
    onUpdate,
    toBuy
}) {
    return (
        <nav className="navbar-container">

            <h2 className="navbar-logo">RL-CUBE</h2>

            {admin && (
                <>
                    <span className="navbar-welcome">
                        HELLO, Admin
                    </span>

                    <div className="navbar-links">

                        {/* <button
                            className="navbar-btn"
                            onClick={onHome}
                        >
                            Home
                        </button> */}

                        <button
                            className="navbar-btn"
                            onClick={onlogout}
                        >
                            Logout
                        </button>

                        {/* <button
                            className="navbar-btn"
                            onClick={onReservation}
                        >
                            Reservation
                        </button> */}

                        <button
                            className="navbar-btn"
                            onClick={onUpdate}
                        >
                            Update
                        </button>

                    </div>
                </>
            )}

            {user && (
                <>
                    <span className="navbar-welcome">
                        HELLO, {user.username}
                    </span>

                    <div className="navbar-links">

                        <button
                            className="navbar-btn"
                            onClick={onHome}
                        >
                            Home
                        </button>

                        <button
                            className="navbar-btn"
                            onClick={toBuy}
                        >
                            Cart
                        </button>

                        <button
                            className="navbar-btn"
                            onClick={onReservation}
                        >
                            Reservation
                        </button>

                        <button
                            className="navbar-btn"
                            onClick={onlogout}
                        >
                            Logout
                        </button>

                    </div>
                </>
            )}

        </nav>
    );
}

export default NavBar;