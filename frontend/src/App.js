import './App.css';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import Home from './components/Home';
import NavBar from './components/Navbar';
import Authentication from './components/Authentication';
import AdminPage from './components/AdminPage';
import Reservation from './components/Reservation';
import BuyPage from './components/BuyPage';
import CartPage from './components/CartPage';

function App() {

    const [admin, setAdmin] = useState(null);
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    const [page, setPage] = useState('home');
    const [reservations, setReservations] = useState([]);
    const [selectedFood, setSelectedFood] = useState(null);
    const [buyFood, setBuyFood] = useState(null);

    // LOGIN
    const handleLogin = async (username, password) => {

        const formData = new FormData();

        formData.append('username', username);
        formData.append('password', password);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/login', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Login failed');
            }

            if (data.role === 'admin') {
                setAdmin(data);
            } else if (data.role === 'user') {
                setUser(data);
            }

            setError('');

        } catch (error) {
            setError(error.message);
        }
    };

    // REGISTER
    const handleRegister = async (name, email, number, password) => {

        const formData = new FormData();

        formData.append('username', name);
        formData.append('email', email);
        formData.append('ph_number', number);
        formData.append('password', password);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/register', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Registration failed');
            }

            alert(data.message || 'Registration successful');
            setError('');

        } catch (error) {
            setError(error.message);
        }
    };

    // LOGOUT
    const handleLogout = () => {

        setAdmin(null);
        setUser(null);
        setReservations([]);
        setSelectedFood(null);
        setBuyFood(null);
        setPage('home');
        setError('');
    };

    // OPEN CART WHEN USER CLICKS RESERVE SEAT
    const handleReserve = (food) => {

        setSelectedFood(food);
        setPage('cart');
        setError('');
    };

    // CONFIRM RESERVATION FROM CART PAGE
    const handleConfirmReservation = async (details) => {

        if (!user || !selectedFood) {
            setError('Please login and select food first');
            return;
        }

        const formData = new FormData();

        formData.append('num_user', details.numUser);
        formData.append('food_qty', details.foodQty);
        formData.append('b_date', details.bookingDate);
        formData.append('b_time', details.bookingTime);

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/reserve/${user.user_id}/${selectedFood.id}`,
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Reservation failed');
            }

            alert(data.message);

            setSelectedFood(null);

            await fetchReservations();

            setPage('reservations');

        } catch (error) {
            setError(error.message);
        }
    };

    // VIEW RESERVATIONS
    const fetchReservations = async () => {

        if (!user) return;

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/view/${user.user_id}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to load reservations');
            }

            const formattedData = data.map(item => ({
                id: item.id,
                foodname: item.Name,
                price: item.Price,
                food_category: item.Category,
                customer: item.Customer,
                numberOfCustomers: item['Number of Customer'],
                quantity: item['Food Quantity'],
                date: item.Date,
                time: item.Time,
                totalPrice: item['Total Price']
            }));

            setReservations(formattedData);

        } catch (error) {
            setError(error.message);
        }
    };

    // DELETE RESERVATION
    const handleDelete = async (reservationId) => {

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/delete/${reservationId}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Delete failed');
            }

            alert(data.message);

            setReservations(prev =>
                prev.filter(item => item.id !== reservationId)
            );

        } catch (error) {
            setError(error.message);
        }
    };

    // BUY FOOD
    const handleBuy = (food) => {

        setBuyFood(food);
        setPage('buy');
    };

    // CONFIRM BUY
  const handleConfirm = async () => {

    alert('Purchase confirmed successfully!');

    setBuyFood(null);

    await fetchReservations();

    setPage('reservations');
};
    // CANCEL BUY
    const handleCancelBuy = () => {

        setBuyFood(null);
        setPage('reservations');
    };

    // OPEN RESERVATIONS
    const handleOpenReservations = async () => {

        await fetchReservations();
        setPage('reservations');
    };

    return (

        <div className="App">

            {!admin && !user ? (

                <Authentication
                    onlogin={handleLogin}
                    onRegister={handleRegister}
                    setError={setError}
                />

            ) : (

                <>

                    <NavBar
                        user={user}
                        admin={admin}
                        onlogout={handleLogout}
                        onHome={() => setPage('home')}
                        onReservation={handleOpenReservations}
                        onUpdate={() => setPage('admin')}
                        toBuy={() => setPage('cart')}
                    />

                    {admin ? (

    <>

        {page === 'home' && (
            <AdminPage adminId={admin.admin_id} />
        )}

        {page === 'admin' && (
            <AdminPage adminId={admin.admin_id} />
        )}

        {page === 'reservations' && (
            <div className="admin-reservation-message">
                <h2>Reservation Management</h2>
                <p>
                    Admin reservation viewing requires an
                    admin reservation API endpoint in FastAPI.
                </p>
            </div>
        )}

    </>

) : (

                        <>

                            {page === 'home' && (
                                <Home onReserve={handleReserve} />
                            )}

                            {page === 'cart' && (
                                <CartPage
                                    food={selectedFood}
                                    onConfirm={handleConfirmReservation}
                                    onCancel={() => {
                                        setSelectedFood(null);
                                        setPage('home');
                                    }}
                                />
                            )}

                            {page === 'reservations' && (
                                <Reservation
                                    Reserv={reservations}
                                    onDelete={handleDelete}
                                    onBuy={handleBuy}
                                />
                            )}

                            {page === 'buy' && (
                                <BuyPage
                                    Buy={buyFood}
                                    onCancel={handleCancelBuy}
                                    onConfirm={handleConfirm}
                                />
                            )}

                        </>

                    )}

                </>

            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

        </div>
    );
}

export default App;