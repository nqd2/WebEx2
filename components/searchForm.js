const { useState } = React;

function SearchForm({ onChangeValue }) {
    return (
        <div className="search-section">
            <div className="search-container">
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/149/149852.png" 
                    alt="Search" 
                    className="search-icon"
                />
                <input
                    type="text"
                    className="search-input"
                    placeholder="Tìm kiếm theo tên hoặc username..."
                    onChange={(e) => onChangeValue(e.target.value)}
                />
            </div>
        </div>
    );
}

