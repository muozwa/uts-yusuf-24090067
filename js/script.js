// ===== GLOBAL DATA =====
const summaryData = {
    totalProducts: 120,
    totalSales: 85,
    totalRevenue: 12500000
};

const productsData = [
    { id: 1, name: "Nugget Ayam", price: 25000, stock: 50 },
    { id: 2, name: "Americano", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];

// ===== LOGIN FUNCTIONALITY =====
function initializeLogin() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            
            // Reset error messages
            emailError.style.display = 'none';
            passwordError.style.display = 'none';
            
            let isValid = true;
            
            // Validasi email
            if (!email) {
                emailError.style.display = 'block';
                isValid = false;
            }
            
            // Validasi password
            if (!password) {
                passwordError.style.display = 'block';
                isValid = false;
            }
            
            // Jika validasi berhasil
            if (isValid) {
                if (password !== '24090067') {
                    alert('Error: Password harus menggunakan NIM Anda (24090067)!');
                    return;
                }
                
                alert('Login berhasil!');
                window.location.href = 'dashboard.html';
            }
        });

        // Hide error saat user mulai mengetik
        document.getElementById('email').addEventListener('input', function() {
            document.getElementById('emailError').style.display = 'none';
        });

        document.getElementById('password').addEventListener('input', function() {
            document.getElementById('passwordError').style.display = 'none';
        });
    }
}

// ===== DASHBOARD FUNCTIONALITY =====
function initializeDashboard() {
    const totalProductsElem = document.getElementById('totalProducts');
    const totalSalesElem = document.getElementById('totalSales');
    const totalRevenueElem = document.getElementById('totalRevenue');
    
    if (totalProductsElem && totalSalesElem && totalRevenueElem) {
        totalProductsElem.textContent = summaryData.totalProducts;
        totalSalesElem.textContent = summaryData.totalSales;
        totalRevenueElem.textContent = 'Rp ' + summaryData.totalRevenue.toLocaleString('id-ID');
    }
}

// ===== PRODUCTS FUNCTIONALITY =====
function initializeProductsTable() {
    const tableBody = document.getElementById('productsTableBody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        productsData.forEach((product, index) => {
            const row = document.createElement('tr');
            
            let stockClass = 'stok-bagus';
            let stockIcon = '✓';
            
            if (product.stock < 30) stockClass = 'stok-medium';
            if (product.stock < 10) stockClass = 'stok-low';

            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>Rp ${product.price.toLocaleString('id-ID')}</td>
                <td>
                    <span class="stock-indicator ${stockClass}">
                        ${product.stock} ${stockIcon}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                        <button class="btn-delete" onclick="deleteProduct(${product.id}, this)">Delete</button>
                    </div>
                </td>
            `;
            
            tableBody.appendChild(row);
        });
    }
}

function editProduct(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        alert(`Edit produk: ${product.name}`);
    }
}

function deleteProduct(productId, button) {
    if (confirm("Yakin hapus produk ini?")) {
        const productIndex = productsData.findIndex(p => p.id === productId);
        
        if (productIndex !== -1) {
            productsData.splice(productIndex, 1);
            const row = button.closest('tr');
            row.remove();
            refreshTableNumbers();
            alert('Produk berhasil dihapus!');
        }
    }
}

function refreshTableNumbers() {
    const rows = document.querySelectorAll('#productsTableBody tr');
    rows.forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}

// ===== NAVIGATION FUNCTIONS =====
function goToDashboard() {
    window.location.href = 'dashboard.html';
}

function goToProducts() {
    window.location.href = 'products.html';
}

function logout() {
    if (confirm('Yakin ingin logout?')) {
        window.location.href = 'index.html';
    }
}

// ===== INITIALIZE ALL =====
document.addEventListener('DOMContentLoaded', function() {
    initializeLogin();
    initializeDashboard();
    initializeProductsTable();
    
    // Menu active state
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
});