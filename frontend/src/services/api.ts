// API configuration and helper functions

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Initiates Google OAuth login by redirecting to the backend OAuth endpoint
 * The backend will redirect to Google's consent screen
 */
export const initiateGoogleLogin = (): void => {
    // Redirect to backend's Google OAuth endpoint
    // The backend handles the OAuth flow and redirects back with a token
    window.location.href = `${API_BASE_URL}/auth/google`;
};

/**
 * Fetches the current user's profile using the stored JWT token
 */
export const fetchCurrentUser = async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }

    return response.json();
};

/**
 * Logs out the user by calling the backend logout endpoint
 */
export const logoutUser = async (token: string): Promise<void> => {
    await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
