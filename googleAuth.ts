
export interface GoogleUserData {
  name: string;
  email: string;
  picture: string;
  sub: string;
}

export const decodeGoogleJwt = (token: string): GoogleUserData => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Falha ao decodificar token do Google", error);
    throw new Error("Invalid Token");
  }
};

export const initializeGoogleLogin = (callback: (response: any) => void) => {
  if (typeof window !== 'undefined' && (window as any).google) {
    (window as any).google.accounts.id.initialize({
      client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com", // Substitua pelo seu Client ID real
      callback: callback,
      auto_select: false,
      cancel_on_tap_outside: true,
    });
  }
};
