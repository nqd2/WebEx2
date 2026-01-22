const { useState, useEffect } = React;

function ResultTable({ keyword, user, onAdded }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Lỗi khi tải dữ liệu:", err);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (user) {
            setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
            onAdded();
        }
    }, [user]);

    const filteredUsers = users.filter(
        (u) =>
            u.name.toLowerCase().includes(keyword.toLowerCase()) ||
            u.username.toLowerCase().includes(keyword.toLowerCase())
    );

    const editUser = (user) => {
        setEditing({ ...user, address: { ...user.address } });
    };

    const handleEditChange = (field, value) => {
        if (["street", "suite", "city"].includes(field)) {
            setEditing({ ...editing, address: { ...editing.address, [field]: value } });
        } else {
            setEditing({ ...editing, [field]: value });
        }
    };

    const saveUser = () => {
        if (editing.name === "" || editing.username === "") {
            alert("Vui lòng nhập Name và Username!");
            return;
        }
        setUsers(prev => prev.map(u => u.id === editing.id ? editing : u));
        setEditing(null);
    };

    const removeUser = (id) => {
        if (confirm("Bạn có chắc muốn xóa người dùng này?")) {
            setUsers((prev) => prev.filter((u) => u.id !== id));
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/2572/2572383.png" 
                    alt="Loading" 
                    className="loading-icon"
                />
                Đang tải dữ liệu...
            </div>
        );
    }

    return (
        <>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Họ tên</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Thành phố</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((u) => (
                                <tr key={u.id}>
                                    <td>{u.id}</td>
                                    <td>{u.name}</td>
                                    <td>{u.username}</td>
                                    <td>{u.email}</td>
                                    <td>{u.address.city}</td>
                                    <td>
                                        <button className="btn-edit" onClick={() => editUser(u)}>
                                            <img 
                                                src="https://cdn-icons-png.flaticon.com/512/1827/1827933.png" 
                                                alt="Edit" 
                                                className="action-icon"
                                            />
                                            Sửa
                                        </button>
                                        <button className="btn-delete" onClick={() => removeUser(u.id)}>
                                            <img 
                                                src="https://cdn-icons-png.flaticon.com/512/3096/3096687.png" 
                                                alt="Delete" 
                                                className="action-icon"
                                            />
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-results">
                                    Không tìm thấy kết quả phù hợp
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {editing && (
                <div className="modal-overlay" onClick={() => setEditing(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h4>Chỉnh sửa người dùng</h4>

                        <div className="form-group">
                            <label htmlFor="edit-name">Name *</label>
                            <input
                                id="edit-name"
                                type="text"
                                value={editing.name}
                                onChange={(e) => handleEditChange("name", e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="edit-username">Username *</label>
                            <input
                                id="edit-username"
                                type="text"
                                value={editing.username}
                                onChange={(e) => handleEditChange("username", e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="edit-email">Email</label>
                            <input
                                id="edit-email"
                                type="email"
                                value={editing.email}
                                onChange={(e) => handleEditChange("email", e.target.value)}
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
                                <label htmlFor="edit-street">Đường</label>
                                <input
                                    id="edit-street"
                                    type="text"
                                    value={editing.address.street}
                                    onChange={(e) => handleEditChange("street", e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="edit-suite">Số nhà</label>
                                <input
                                    id="edit-suite"
                                    type="text"
                                    value={editing.address.suite}
                                    onChange={(e) => handleEditChange("suite", e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="edit-city">Thành phố</label>
                                <input
                                    id="edit-city"
                                    type="text"
                                    value={editing.address.city}
                                    onChange={(e) => handleEditChange("city", e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="edit-phone">Số điện thoại</label>
                            <input
                                id="edit-phone"
                                type="text"
                                value={editing.phone}
                                onChange={(e) => handleEditChange("phone", e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="edit-website">Website</label>
                            <input
                                id="edit-website"
                                type="text"
                                value={editing.website}
                                onChange={(e) => handleEditChange("website", e.target.value)}
                            />
                        </div>

                        <div className="modal-buttons">
                            <button className="btn-save" onClick={saveUser}>
                                <img 
                                    src="https://cdn-icons-png.flaticon.com/512/5278/5278658.png" 
                                    alt="Save" 
                                    className="btn-icon"
                                />
                                Lưu
                            </button>
                            <button className="btn-cancel" onClick={() => setEditing(null)}>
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
        </>
    );
}

