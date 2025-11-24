import { useState, useEffect, useMemo } from 'react';
import productFilterApi from '@apis/user/productFilterApi';

// Giá trị mặc định
const MAX_PRICE_DEFAULT = 10000000;

export const useProductFilter = () => {
    // --- State dữ liệu gốc ---
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- State bộ lọc ---
    const [filterState, setFilterState] = useState({
        category: 'Tất cả',
        priceRange: [0, MAX_PRICE_DEFAULT],
        selectedSizes: new Set(), // Dùng Set để thao tác nhanh hơn
        sortConfig: { key: null, order: 'desc' }
    });

    // --- 1. Fetch dữ liệu khi mount ---
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // Gọi API lấy toàn bộ sản phẩm về để lọc client
                const response = await productFilterApi.getAllForFilter();
                // Kiểm tra cấu trúc response (phòng trường hợp trả về { data: [...] } hoặc [...])
                const data = Array.isArray(response) ? response : (response.data || []);
                setAllProducts(data);
            } catch (err) {
                console.error("Lỗi tải sản phẩm bộ lọc:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // --- 2. Tính toán danh sách Option (Category, Size) từ dữ liệu thực tế ---
    const availableOptions = useMemo(() => {
        if (!allProducts.length) return { categories: ['Tất cả'], sizes: [] };

        const categorySet = new Set(['Tất cả']);
        const sizeSet = new Set();

        allProducts.forEach(product => {
            // Lấy Category
            if (product.productKind) {
                categorySet.add(product.productKind.trim());
            }
            // Lấy Size
            if (Array.isArray(product.sizes)) {
                product.sizes.forEach(s => {
                    if (s.sizes) sizeSet.add(s.sizes);
                });
            }
        });

        // Sắp xếp Size tăng dần
        const sortedSizes = Array.from(sizeSet).sort((a, b) => {
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            return (!isNaN(numA) && !isNaN(numB)) ? numA - numB : a.localeCompare(b);
        });

        return {
            categories: Array.from(categorySet), // Không sort category để "Tất cả" luôn ở đầu
            sizes: sortedSizes
        };
    }, [allProducts]);

    // --- 3. Logic Lọc & Sắp xếp (Core Logic) ---
    const filteredProducts = useMemo(() => {
        if (loading || !allProducts.length) return [];

        let result = [...allProducts];

        // Lọc Category
        if (filterState.category !== 'Tất cả') {
            result = result.filter(p => 
                p.productKind && p.productKind.trim() === filterState.category
            );
        }

        // Lọc Giá
        result = result.filter(p =>
            p.price >= filterState.priceRange[0] &&
            p.price <= filterState.priceRange[1]
        );

        // Lọc Size
        if (filterState.selectedSizes.size > 0) {
            result = result.filter(p =>
                Array.isArray(p.sizes) &&
                p.sizes.some(s => filterState.selectedSizes.has(s.sizes))
            );
        }

        // Sắp xếp
        if (filterState.sortConfig.key) {
            const { key, order } = filterState.sortConfig;
            const multiplier = order === 'asc' ? 1 : -1;

            result.sort((a, b) => {
                if (key === 'price') {
                    return (a.price - b.price) * multiplier;
                }
                // Logic sắp xếp khác nếu cần (ví dụ theo tên)
                return 0;
            });
        }

        return result;
    }, [allProducts, filterState, loading]);

    // --- 4. Các hành động (Actions) để UI gọi ---
    const handlers = {
        setCategory: (category) => {
            setFilterState(prev => ({ ...prev, category }));
        },
        setPriceRange: (range) => {
            setFilterState(prev => ({ ...prev, priceRange: range }));
        },
        toggleSize: (size) => {
            setFilterState(prev => {
                const newSizes = new Set(prev.selectedSizes);
                if (newSizes.has(size)) newSizes.delete(size);
                else newSizes.add(size);
                return { ...prev, selectedSizes: newSizes };
            });
        },
        setSort: (key) => {
            setFilterState(prev => {
                const isSameKey = prev.sortConfig.key === key;
                const newOrder = (isSameKey && prev.sortConfig.order === 'desc') ? 'asc' : 'desc';
                return { ...prev, sortConfig: { key, order: newOrder } };
            });
        }
    };

    return {
        products: filteredProducts, // Danh sách kết quả cuối cùng
        allProductsCount: allProducts.length,
        loading,
        error,
        filterState,     // Trạng thái hiện tại (để UI hiển thị active/checked)
        availableOptions, // Danh sách Categories/Sizes có sẵn để render menu
        handlers,        // Các hàm xử lý sự kiện
        constants: { MAX_PRICE: MAX_PRICE_DEFAULT }
    };
};