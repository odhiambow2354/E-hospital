
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (requiredRole: UserRole | UserRole[]) => boolean;
  updateUserProfile: (profileData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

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
  const navigate = useNavigate();
  const { toast } = useToast();
  
  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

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
      
      // Redirect based on role
      if (foundUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (foundUser.role === 'nurse') {
        navigate('/nurse/patients');
      } else if (foundUser.role === 'kin') {
        navigate('/kin/patient');
      }
      
      toast({
        title: "Login Successful",
        description: `Welcome back, ${foundUser.name}`,
      });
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
    navigate('/');
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  // Add updateUserProfile function
  const updateUserProfile = async (profileData: Partial<User>) => {
    if (!user) return;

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
      updateUserProfile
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
