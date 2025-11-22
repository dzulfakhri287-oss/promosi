// Fungsi utama untuk mengelola interaksi menu
document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('main');

    // 1. Tambahkan Kontrol Filter dan Sortir ke HTML
    const controlsHTML = `
        <div class="menu-controls">
            <input type="text" id="search-input" placeholder="Cari nama menu...">
            <select id="sort-select">
                <option value="default">Urutkan Berdasarkan...</option>
                <option value="price-asc">Harga Termurah</option>
                <option value="price-desc">Harga Termahal</option>
            </select>
        </div>
    `;
    // Sisipkan kontrol di bagian atas konten utama
    mainContent.insertAdjacentHTML('afterbegin', controlsHTML);

    // Dapatkan semua item menu
    const menuItems = document.querySelectorAll('.menu-item');
    const menuListFood = document.querySelector('#makanan .menu-list');
    const menuListDrink = document.querySelector('#minuman .menu-list');

    // 2. Logika Sorting (Pengurutan)
    const sortSelect = document.getElementById('sort-select');
    sortSelect.addEventListener('change', () => {
        sortMenu(sortSelect.value);
    });

    function sortMenu(criteria) {
        // Gabungkan semua item menjadi satu array untuk diurutkan
        const allItemsArray = Array.from(document.querySelectorAll('.menu-item'));

        if (criteria === 'price-asc' || criteria === 'price-desc') {
            allItemsArray.sort((a, b) => {
                // Ambil harga dari teks (misal: "Rp 25.000")
                const priceA = parsePrice(a.querySelector('.price').textContent);
                const priceB = parsePrice(b.querySelector('.price').textContent);

                if (criteria === 'price-asc') {
                    return priceA - priceB; // Termurah ke Termahal
                } else {
                    return priceB - priceA; // Termahal ke Termurah
                }
            });
        }
        
        // Pindahkan item yang sudah diurutkan kembali ke kategori aslinya
        // Kosongkan kategori
        menuListFood.innerHTML = '';
        menuListDrink.innerHTML = '';

        // Masukkan kembali item ke dalam kategori yang benar
        allItemsArray.forEach(item => {
            const parentSectionId = item.closest('.menu-category').id;
            if (parentSectionId === 'makanan') {
                menuListFood.appendChild(item);
            } else if (parentSectionId === 'minuman') {
                menuListDrink.appendChild(item);
            }
        });
    }

    // Fungsi helper untuk mengubah teks harga menjadi angka
    function parsePrice(priceText) {
        return parseInt(priceText.replace('Rp', '').replace('.', '').trim());
    }


    // 3. Logika Filtering (Pencarian)
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterMenu(searchTerm);
    });

    function filterMenu(searchTerm) {
        menuItems.forEach(item => {
            const itemName = item.querySelector('h3').textContent.toLowerCase();
            
            // Tampilkan item jika nama menu mengandung kata kunci pencarian
            if (itemName.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

});