// Fetch the details of the restaurant by ID
export const fetchRestaurantDetails = async (restaurantId) => {
    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/restaurants/${restaurantId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch restaurant details. Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
};

// Fetch the menu products for the specific restaurant
export const fetchRestaurantProducts = async (restaurantId) => {
    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/restaurants/${restaurantId}/products`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch restaurant products. Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
};

// Handle adding a specific product to the user's cart/order
export const handleAddToCart = async (productToAdd, id, addToCart, navigate, deliveryFee) => {
    const token = localStorage.getItem('jwt');
    
    if (!token) {
        navigate('/login');
        return;
    }
    
    // update a view in the tcp server
    try {
        await fetch(`${process.env.REACT_APP_API_URL}/api/restaurants/${id}/products/${productToAdd.id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error("Failed to trigger product view update:", error);
    }
    addToCart({ 
        ...productToAdd, 
        restaurantId: parseInt(id),
        deliveryFee: deliveryFee
    });
};

const decodeJwtPayload = (token) => {
    if (!token) {
        return null;
    }

    const payload = token.split('.')[1];
    if (!payload) {
        return null;
    }

    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);

    try {
        return JSON.parse(atob(padded));
    } catch {
        return null;
    }
};

export const getUserIdFromToken = (token) => {
    const decoded = decodeJwtPayload(token);
    return decoded?.userId ?? null;
};

export const fetchUserDetails = async (userId) => {
    const response = await fetch(`${process.env.REACT_APP_API_URL}/api/users/${userId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch user details. Status: ${response.status}`);
    }

    return response.json();
};

export const normalizeLocation = (location) => {
    if (!location || typeof location !== 'object') {
        return null;
    }

    const x = Number(location.x);
    const y = Number(location.y);

    if (Number.isNaN(x) || Number.isNaN(y)) {
        return null;
    }

    return { x, y };
};

// Calculate Euclidean distance between two geolocation points
export const calculateDistance = (userLocation, restaurantLocation) => {
    // Fallback: if a location is missing, return Infinity so it appears last in the sorted list
    const normalizedUserLocation = normalizeLocation(userLocation);
    const normalizedRestaurantLocation = normalizeLocation(restaurantLocation);

    if (!normalizedUserLocation || !normalizedRestaurantLocation) return Infinity; 
    
    const { x: x1, y: y1 } = normalizedUserLocation;
    const { x: x2, y: y2 } = normalizedRestaurantLocation;
    
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
};