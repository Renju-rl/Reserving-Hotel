import { useState, useEffect } from "react";

function AdminPage({ adminId }) {

    const [foodname, setFoodname] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [foods, setFoods] = useState([]);

    // VIEW FOOD
    const fetchFoods = async () => {

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/foodView'
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to load food');
            }

            setFoods(data);

        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    // ADD FOOD
    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append('admin_id', adminId);
        formData.append('foodname', foodname);
        formData.append('price', price);
        formData.append('food_category', category);

        try {

            const response = await fetch(
                'http://127.0.0.1:8000/api/foodID',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to add food');
            }

            alert(data.message);

            setFoodname('');
            setPrice('');
            setCategory('');

            fetchFoods();

        } catch (error) {
            alert(error.message);
        }
    };

    // DELETE FOOD
    const handleDelete = async (foodId) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this food?'
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/food/${foodId}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to delete food');
            }

            alert(data.message);

            setFoods(prev =>
                prev.filter(food => food.id !== foodId)
            );

        } catch (error) {
            alert(error.message);
        }
    };

    return (

        <div className="admin-dashboard">

            <header className="admin-header">

                <div className="admin-brand">

                    <span className="admin-brand-icon">
                        F
                    </span>

                    <div>
                        <h2>Food Management</h2>
                        <p>Admin Dashboard</p>
                    </div>

                </div>

                <div className="admin-profile">

                    <span className="admin-profile-icon">
                        A
                    </span>

                    <span>Administrator</span>

                </div>

            </header>

            <main className="admin-main">

                <section className="admin-welcome">

                    <div>

                        <p className="admin-subtitle">
                            ADMINISTRATION
                        </p>

                        <h1>Manage Your Food Menu</h1>

                        <p className="admin-description">
                            Add, manage and organize your food items easily.
                        </p>

                    </div>

                    <div className="admin-welcome-icon">
                        🍽️
                    </div>

                </section>

                <section className="admin-stats">

                    <div className="admin-stat-card">

                        <span className="stat-icon">
                            🍔
                        </span>

                        <div>
                            <p>Total Food Items</p>
                            <h3>{foods.length}</h3>
                        </div>

                    </div>

                    <div className="admin-stat-card">

                        <span className="stat-icon">
                            📂
                        </span>

                        <div>
                            <p>Food Categories</p>

                            <h3>
                                {
                                    new Set(
                                        foods.map(food => food.food_category)
                                    ).size
                                }
                            </h3>

                        </div>

                    </div>

                </section>

                <section className="admin-content">

                    {/* ADD FOOD */}

                    <div className="admin-form-card">

                        <div className="section-heading">

                            <div>
                                <span className="section-label">
                                    FOOD MANAGEMENT
                                </span>

                                <h2>Add New Food</h2>
                            </div>

                            <span className="heading-icon">
                                ＋
                            </span>

                        </div>

                        <form
                            className="food-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="food-form-group">

                                <label>Food Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter food name"
                                    value={foodname}
                                    onChange={e =>
                                        setFoodname(e.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="food-form-group">

                                <label>Price (₹)</label>

                                <input type="number" placeholder="Enter price" value={price} 
                                onChange={e => setPrice(e.target.value) } min="1" required/>

                            </div>

                            <div className="food-form-group">

                                <label>Category</label>

                                <input type="text" placeholder="Enter food category" value={category} 
                                onChange={e =>setCategory(e.target.value)} required />
                            </div>
                            <button className="food-add-button" type="submit"> ＋ Add Food Item </button>
                        </form>

                    </div>

                    {/* MANAGE FOOD */}

                    <div className="admin-food-card">

                        <div className="section-heading">

                            <div>
                                <span className="section-label"> YOUR MENU </span>
                                <h2>Manage Food</h2>
                            </div>

                            <span className="food-count">{foods.length} Items </span>

                        </div>

                        <div className="food-list">

                            {foods.map(food => (

                                <div className="food-item" key={food.id}>

                                    <div className="food-item-icon">🍽️</div>

                                    <div className="food-item-details">

                                        <h3>{food.foodname}</h3>

                                        <p>{food.food_category}</p>

                                    </div>

                                    <div className="food-item-price">
                                        ₹{food.price}
                                    </div>

                                    <button className="food-delete-button"onClick={() =>handleDelete(food.id)}>Delete</button>

                                </div>

                            ))}

                            {foods.length === 0 && (

                                <div className="empty-food-list">

                                    <span>🍽️</span>

                                    <h3>No Food Items Yet</h3>

                                    <p>
                                        Add your first food item using the form.
                                    </p>

                                </div>

                            )}

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminPage;