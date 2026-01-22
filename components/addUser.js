const { useState } = React;

function AddUser({ onAdd }) {
    const [adding, setAdding] = useState(false);
    const [user, setUser] = useState({
        name: "",
        username: "",
        email: "",
        address: { street: "", suite: "", city: "" },
        phone: "",
        website: ""
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        if (["street", "suite", "city"].includes(id)) {
            setUser({ ...user, address: { ...user.address, [id]: value } });
        } else {
            setUser({ ...user, [id]: value });
        }
    };

    const handleAdd = () => {
        if (user.name === "" || user.username === "") {
            alert("Vui lòng nhập Name và Username!");
            return;
        }
        onAdd(user);
        setUser({
            name: "",
            username: "",
            email: "",
            address: { street: "", suite: "", city: "" },
            phone: "",
            website: ""
        });
        setAdding(false);
    };

    return (
        <div className="add-section">
            <button className="btn-primary" onClick={() => setAdding(true)}>
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png" 
                    alt="Add" 
                    className="btn-icon"
                />
                Thêm người dùng mới
            </button>

            {adding && (
                <div className="modal-overlay" onClick={() => setAdding(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h4>Thêm người dùng</h4>
                        
                        <div className="form-group">
                            <label htmlFor="name">Name *</label>
                            <input
                                id="name"
                                type="text"
                                value={user.name}
                                onChange={handleChange}
                                placeholder="Nhập tên đầy đủ"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="username">Username *</label>
                            <input
                                id="username"
                                type="text"
                                value={user.username}
                                onChange={handleChange}
                                placeholder="Nhập username"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={user.email}
                                onChange={handleChange}
                                placeholder="example@email.com"
                            />
                        </div>

                        <div className="address-group">
                            <h5>
                                <img 
                                    src="https://cdn-icons-png.flaticon.com/512/684/684908.png" 
                                    alt="Address" 
                                    className="address-icon"
                                />
                                Địa chỉ
                            </h5>
                            <div className="form-group">
                                <label htmlFor="street">Đường</label>
                                <input
                                    id="street"
                                    type="text"
                                    value={user.address.street}
                                    onChange={handleChange}
                                    placeholder="Tên đường"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="suite">Số nhà</label>
                                <input
                                    id="suite"
                                    type="text"
                                    value={user.address.suite}
                                    onChange={handleChange}
                                    placeholder="Số nhà/Căn hộ"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="city">Thành phố</label>
                                <input
                                    id="city"
                                    type="text"
                                    value={user.address.city}
                                    onChange={handleChange}
                                    placeholder="Tên thành phố"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Số điện thoại</label>
                            <input
                                id="phone"
                                type="text"
                                value={user.phone}
                                onChange={handleChange}
                                placeholder="0123456789"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="website">Website</label>
                            <input
                                id="website"
                                type="text"
                                value={user.website}
                                onChange={handleChange}
                                placeholder="www.example.com"
                            />
                        </div>

                        <div className="modal-buttons">
                            <button className="btn-save" onClick={handleAdd}>
                                <img 
                                    src="https://cdn-icons-png.flaticon.com/512/5278/5278658.png" 
                                    alt="Save" 
                                    className="btn-icon"
                                />
                                Lưu
                            </button>
                            <button className="btn-cancel" onClick={() => setAdding(false)}>
                                <img 
                                    src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" 
                                    alt="Cancel" 
                                    className="btn-icon"
                                />
                                Hủy
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

