class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
    this.user = JSON.parse(localStorage.getItem('user') || localStorage.getItem('currentUser') || 'null');
  }

  notifyAuthUpdated() {
    try {
      window.dispatchEvent(new CustomEvent('auth:updated', { detail: { user: this.user } }));
    } catch (_) {
      // ignore
    }
  }

  // Store token and user data
  setAuth(token, user) {
    const nextToken = token || this.token || localStorage.getItem('token');
    this.token = nextToken;
    this.user = user;
    if (nextToken) {
      localStorage.setItem('token', nextToken);
    }
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.notifyAuthUpdated();
  }

  // Clear auth data
  clearAuth() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('currentUser');
    this.notifyAuthUpdated();
  }

  // Get current token
  getToken() {
    return this.token;
  }

  // Get current user
  getUser() {
    return this.user;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token;
  }

  // Make authenticated API call with token refresh
  async authenticatedFetch(url, options = {}) {
    const token = this.getToken();
    if (!token) {
      throw new Error('No authentication token available');
    }

    const headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      // Handle token expiration
      if (response.status === 403) {
        const errorData = await response.json();
        if (errorData.message.includes('expired') || errorData.message.includes('User not found')) {
          this.clearAuth();
          // Show a more user-friendly message
          if (errorData.message.includes('User not found')) {
            alert('Your session has expired. Please login again.');
          } else {
            alert('Session expired - please login again');
          }
          window.location.href = '/login';
          throw new Error('Session expired - please login again');
        }
      }

      return response;
    } catch (error) {
      console.error('Authenticated fetch error:', error);
      throw error;
    }
  }

  // Login method
  async login(email, password) {
    try {
      const response = await fetch('http://localhost:5001/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        this.setAuth(data.token, data.user);
        return data;
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Register method
  async register(username, email, password) {
    try {
      const response = await fetch('http://localhost:5001/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        this.setAuth(data.token, data.user);
        return data;
      } else {
        throw new Error(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Logout method
  logout() {
    this.clearAuth();
    window.location.href = '/login';
  }
}

export default new AuthService();
