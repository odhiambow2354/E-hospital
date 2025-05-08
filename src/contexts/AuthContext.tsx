
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Notification } from '@/types';
import { useToast } from "@/components/ui/use-toast";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (requiredRole: UserRole | UserRole[]) => boolean;
  updateUserProfile: (profileData: Partial<User>) => Promise<void>;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'date'>) => void;
  removeNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  redirectAfterLogin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock notifications
const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'System Update',
    message: 'The system will undergo maintenance tonight from 2-4 AM.',
    date: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    isRead: false,
    type: 'info'
  },
  {
    id: '2',
    title: 'New Patient Admitted',
    message: 'Patient John Doe has been admitted to Room A-101.',
    date: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    isRead: true,
    type: 'success'
  }
];

// Mock users for demo purposes
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@hospital.com',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=AU&background=%231A73E8&textColor=white',
  },
  {
    id: '2',
    name: 'Nurse Smith',
    email: 'nurse@hospital.com',
    role: 'nurse',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=NS&background=%2333C3F0&textColor=white',
  },
  {
    id: '3',
    name: 'Family Member',
    email: 'family@example.com',
    role: 'kin',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FM&background=%234285F4&textColor=white',
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { toast } = useToast();
  
  // Remove useNavigate from here - we'll handle navigation differently
  
  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load saved notifications or use mock data
    const savedNotifications = localStorage.getItem('notifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    } else {
      setNotifications(MOCK_NOTIFICATIONS);
    }

    setIsLoading(false);
  }, []);

  // Add a function to handle redirection after login
  const redirectAfterLogin = () => {
    if (!user) return;
    
    // Instead of using useNavigate directly, we'll use window.location
    // This avoids the hook dependency issue
    if (user.role === 'admin') {
      window.location.href = '/admin/dashboard';
    } else if (user.role === 'nurse') {
      window.location.href = '/nurse/patients';
    } else if (user.role === 'kin') {
      window.location.href = '/kin/patient';
    }
  };

  // In a real app, this would call your API
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = MOCK_USERS.find(user => user.email === email);
      if (!foundUser) {
        throw new Error('Invalid credentials');
      }
      
      // In a real app, you'd verify the password here
      
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      
      // Use the new redirect function instead of navigate
      toast({
        title: "Login Successful",
        description: `Welcome back, ${foundUser.name}`,
      });

      // Redirect based on role using window.location instead of navigate
      if (foundUser.role === 'admin') {
        window.location.href = '/admin/dashboard';
      } else if (foundUser.role === 'nurse') {
        window.location.href = '/nurse/patients';
      } else if (foundUser.role === 'kin') {
        window.location.href = '/kin/patient';
      }
      
    } catch (error) {
      toast({
        title: "Login Failed",
        description: error instanceof Error ? error.message : 'An error occurred',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    
    // Use window.location instead of navigate
    window.location.href = '/';
    
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  // Add updateUserProfile function
  const updateUserProfile = async (profileData: Partial<User>) => {
    if (!user) return Promise.reject(new Error("No user is logged in"));

    try {
      // In a real app, this would call an API to update the user profile
      // For now, we'll just update the local user state
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      
      // Update localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  };

  // Notifications handling
  const addNotification = (notification: Omit<Notification, 'id' | 'date'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      isRead: false,
    };

    const updatedNotifications = [newNotification, ...notifications];
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    
    // Show toast for new notification
    toast({
      title: notification.title,
      description: notification.message,
    });
  };

  const removeNotification = (id: string) => {
    const updatedNotifications = notifications.filter(notification => notification.id !== id);
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const markNotificationAsRead = (id: string) => {
    const updatedNotifications = notifications.map(notification => 
      notification.id === id ? { ...notification, isRead: true } : notification
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const hasPermission = (requiredRole: UserRole | UserRole[]) => {
    if (!user) return false;
    
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(user.role);
    }
    
    return user.role === requiredRole;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
      hasPermission,
      updateUserProfile,
      notifications,
      addNotification,
      removeNotification,
      markNotificationAsRead,
      redirectAfterLogin
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
