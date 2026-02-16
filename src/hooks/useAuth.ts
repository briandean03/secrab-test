import create from 'zustand';
import toast from 'react-hot-toast';
import axios from 'axios';

interface User {
  id?: string;
  username: string;
  email: string;
  name: string;
  mobile?: string;
  street?: string;
  city?: string;
  country?: string;
  authToken?: string;
  emailVerified?: boolean;
}

interface UserDetails {
  mobile: string;
  street: string;
  city: string;
  country: string;
  email_verified: boolean;
}

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string, firstName: string, lastName: string, details: UserDetails) => Promise<boolean>;
  signOut: () => void;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'signup' | 'verification';
  setIsAuthModalOpen: (isOpen: boolean) => void;
  setAuthModalMode: (mode: 'signin' | 'signup' | 'verification') => void;
  vendorSignIn: (email: string, password: string) => Promise<boolean>;
  vendorSignOut: () => void;
  vendorUser: User | null;
  showEmailConfirmation: boolean;
  setShowEmailConfirmation: (show: boolean) => void;
  pendingEmail: string;
  setPendingEmail: (email: string) => void;
  showVerificationMessage: boolean;
  setShowVerificationMessage: (show: boolean) => void;
  resendTimer: number;
  setResendTimer: (time: number) => void;
}

const useAuth = create<AuthStore>((set, get) => ({
  user: JSON.parse(localStorage.getItem('userData') || 'null'),
  isLoading: false,
  showEmailConfirmation: false,
  pendingEmail: '',
  isAuthModalOpen: false,
  authModalMode: 'signin',
  vendorUser: null,
  showVerificationMessage: false,
  resendTimer: 0,

  setShowEmailConfirmation: (show: boolean) => set({ showEmailConfirmation: show }),
  setPendingEmail: (email: string) => set({ pendingEmail: email }),
  setIsAuthModalOpen: (isOpen: boolean) => set({ isAuthModalOpen: isOpen }),
  setAuthModalMode: (mode: 'signin' | 'signup' | 'verification') => set({ authModalMode: mode }),
  setShowVerificationMessage: (show: boolean) => set({ showVerificationMessage: show }),
  setResendTimer: (time: number) => set({ resendTimer: time }),

  signIn: async (email: string, password: string) => {
    set({ isLoading: true });
    const data = {
      username: email,
      password,
    };

    const config = {
      method: "post",
      url: `${import.meta.env.VITE_API_BASE_URL}/wp-json/jwt-auth/v1/token`,
      headers: {
        "Content-Type": "application/json",
      },
      data: JSON.stringify(data),
    };

    try {
      const response = await axios.request(config);
      const { token, user_email, user_display_name } = response.data;

      // Fetch additional user data
      const userConfig = {
        method: "get",
        url: `${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/users/me`,
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      };

      const userResponse = await axios.request(userConfig);
      const { meta, id,email_verified } = userResponse.data;
          // Check if user is a subscriber
        // if (!roles.includes("subscriber")) {
        //     toast.error("Only subscribers can log in.");
        //     return false;
        // }

      // Check if email is verified
      console.log("email_verified",userResponse.data)
        if (!email_verified) {
            toast.error("Please verify your email before logging in.", { duration: 5000 });
            return false;
        }
      const fetchUserData = {
        meta:{
          ...meta,
          email_verified:email_verified
        },
        id: id,
        email: user_email,
        name: user_display_name,
        authToken: token,
      }

      // Store token and user data in local storage

      localStorage.setItem('userData', JSON.stringify(fetchUserData));


      set({
        user: {
          id: id,
          email: user_email,
          name: user_display_name,
          authToken: token,
          ...meta, // Set additional user data from meta
        },
      });
      toast.success('Signed in successfully', { duration: 5000 });
      return true;
    } catch (error: any) {
      console.error("Error during sign in:", error); // Log the error
      if (error.response) {
        // Extract the error message from the API response
        const errorMessage = error.response.data?.message || error.response.data?.error || 'Failed to sign in';
        // Remove HTML tags and extract only the error text
        const cleanMessage = errorMessage
          .replace(/<[^>]*>/g, '') // Remove HTML tags
          .replace(/^Error:\s*/i, '') // Remove "Error:" prefix
          .replace(/\s*Lost your password\?.*$/i, '') // Remove "Lost your password?" text
          .trim(); // Remove extra whitespace
        toast.error(cleanMessage, { duration: 5000 });
      } else if (error.request) {
        toast.error('No response received from server', { duration: 5000 });
      } else {
        toast.error(`Error setting up request: ${error.message}`, { duration: 5000 });
      }
      return false;
    } finally {
      set({ isLoading: false });
    }
  },

  signUp: async (email: string, password: string, firstName: string, lastName: string, details: UserDetails) => {
     set({ isLoading: true });


      const data = {
        username: email,
        email,
        password,
        first_name: firstName,
        last_name: lastName,
        meta: {
          mobile: details.mobile,
          street: details.street,
          city: details.city,
          country: details.country,
          email_verified: false // Default to false
        }
      };


      const tokenConfig = {
        method: "post",
        url: `${import.meta.env.VITE_CUSTOM_SERVER_URL}/auth/login`,
        headers: {
          "Content-Type": "application/json",
          // "Authorization": `Basic ${Buffer.from(`${email}:${password}`).toString("base64")}`,
          "Authorization": `Basic ${import.meta.env.VITE_API_TOKEN}`,
        },
        data: JSON.stringify(data),
      };

      try {

        const tokenResponse = await axios.request(tokenConfig);
        if (tokenResponse) {
          const { token } = tokenResponse.data.data;

          if (token) {
            const config = {
              method: "post",
              url: `${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/users`,
              headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
              },
              data: JSON.stringify(data),
            };
            const response = await axios.request(config);
            if (response) {
               set({ authModalMode: 'verification' }); // Set mode to 'verification'
              set({ isAuthModalOpen: true });
              set({ showVerificationMessage: true });
              set({ resendTimer: 90 }); // Set initial timer to 30 seconds
              localStorage.setItem('pendingEmail', email);
            }
            toast.success('Account created successfully', { duration: 5000 });
            return true;
          }
        }

      } catch (error) {
        console.error("Error during sign up:", error); // Log the error
        if (error.response) {
          toast.error(`Failed to create account: ${error?.response?.data?.message}`, { duration: 5000 });
        } else if (error?.request) {
          toast.error('No response received from server', { duration: 5000 });
        } else {
          toast.error(`Error setting up request: ${error.message}`, { duration: 5000 });
        }
        return false;
      } finally {
        set({ isLoading: false });
      }
  },

  signOut: () => {
    localStorage.removeItem('userData');
    set({ user: null });
    toast.success('Signed out successfully', { duration: 5000 });
    window.location.href = '/';
  },

  vendorSignIn: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/wp-json/jwt-auth/v1/token`,
        { username: email, password },
        {
          headers: { "Content-Type": "application/json" }
        }
      );

      const { token } = response.data;
      const vendorResponse = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/wp-json/wp/v2/users/me`,
        {
          headers: { "Authorization": `Bearer ${token}` }
        }
      );

      const storeResponse = await axios.get(
        `${import.meta.env.VITE_DOKAN_URL}/stores/${vendorResponse.data.id}`,
        {
          headers: { "Authorization": `Bearer ${token}` }
        }
      );

      const vendorData = {
        authToken: token,
        ...storeResponse.data
      };

      localStorage.setItem('vendorUserData', JSON.stringify(vendorData));
      set({ vendorUser: vendorData });
      toast.success('Logged in successfully', { duration: 5000 });
      return true;
    } catch (error: any) {
      console.error("Error during vendor sign in:", error);
      if (error.response) {
        // Extract the error message from the API response
        const errorMessage = error.response.data?.message || error.response.data?.error || 'Failed to sign in';
        // Remove HTML tags and extract only the error text
        const cleanMessage = errorMessage
          .replace(/<[^>]*>/g, '') // Remove HTML tags
          .replace(/^Error:\s*/i, '') // Remove "Error:" prefix
          .replace(/\s*Lost your password\?.*$/i, '') // Remove "Lost your password?" text
          .trim(); // Remove extra whitespace
        toast.error(cleanMessage, { duration: 5000 });
      } else if (error.request) {
        toast.error('No response received from server', { duration: 5000 });
      } else {
        toast.error(`Error setting up request: ${error.message}`, { duration: 5000 });
      }
      return false;
    } finally {
      set({ isLoading: false });
    }
  },

  vendorSignOut: () => {
    localStorage.removeItem('vendorUserData');
    set({ vendorUser: null });
    toast.success('Signed out successfully', { duration: 5000 });
  }
}));

export default useAuth;

export { useAuth }