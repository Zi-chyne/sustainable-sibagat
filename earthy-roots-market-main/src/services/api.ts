const API_BASE_URL = import.meta.env.VITE_API_BASE || '/api';

// Helper function to create fetch with timeout
const fetchWithTimeout = (url: string, options: RequestInit = {}, timeout = 10000): Promise<Response> => {
  return Promise.race([
    fetch(url, options),
    new Promise<Response>((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout)
    )
  ]);
};

// Helper function to handle common fetch errors
const handleFetchError = (error: unknown): never => {
  if (error instanceof Error && error.message === 'Request timeout') {
    throw new Error('Connection timeout. Please check if the server is running.');
  }
  if (error instanceof TypeError && error.message.includes('fetch')) {
    throw new Error('Unable to connect to server. Please check if the backend is running and reachable.');
  }
  throw error;
};

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to create headers with auth token
const createHeaders = (includeAuth: boolean = true): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  let data;
  try {
    data = await response.json();
  } catch (error) {
    // If response is not JSON, create a generic error
    throw new Error(`Server error: ${response.status} ${response.statusText}`);
  }
  
  if (!response.ok) {
    // Handle different error formats
    const errorMessage = data.message || data.error || `HTTP ${response.status}: ${response.statusText}`;
    throw new Error(errorMessage);
  }
  
  return data;
};

// Auth API
export const authAPI = {
  startOAuth: (provider: 'google' | 'facebook') => {
    const apiBase = API_BASE_URL.replace(/\/+$/, '');
    window.location.assign(`${apiBase}/auth/${provider}`);
  },

  exchangeOAuthCode: async (code: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/oauth/exchange`, {
        method: 'POST',
        headers: createHeaders(false),
        body: JSON.stringify({ code }),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  register: async (userData: { name: string; email: string; password: string }) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: createHeaders(false),
        body: JSON.stringify(userData),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  login: async (credentials: { email: string; password: string }) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: createHeaders(false),
        body: JSON.stringify(credentials),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },
};

// Cart API
export const cartAPI = {
  addToCart: async (productData: {
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
  }) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: createHeaders(),
        body: JSON.stringify(productData),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getCart: async (userId: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/cart/${userId}`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  updateCartItem: async (productId: string, quantity: number) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/cart/update`, {
        method: 'PUT',
        headers: createHeaders(),
        body: JSON.stringify({ productId, quantity }),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  removeFromCart: async (productId: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/cart/remove/${productId}`, {
        method: 'DELETE',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  clearCart: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/cart/clear`, {
        method: 'DELETE',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },
};

// Orders API
export const ordersAPI = {
  createOrder: async (shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  }) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/orders/create`, {
        method: 'POST',
        headers: createHeaders(),
        body: JSON.stringify({ shippingAddress }),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getUserOrders: async (userId: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/orders/user/${userId}`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getOrder: async (orderId: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },
};

// Admin API
export const adminAPI = {
  getAllOrders: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/orders`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getOrder: async (orderId: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/orders/${orderId}`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  updateOrderStatus: async (orderId: string, status: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: createHeaders(),
        body: JSON.stringify({ status }),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getAllUsers: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/users`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  getStats: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/stats`, {
        method: 'GET',
        headers: createHeaders(),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },

  updateUserRole: async (userId: string, role: string) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: createHeaders(),
        body: JSON.stringify({ role }),
      });
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error);
    }
  },
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/health`);
    return handleResponse(response);
  } catch (error) {
    handleFetchError(error);
  }
};

