import React, { createContext, useContext, useState, useEffect } from "react";
import { User, UserRole, Notification } from "@/types";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (requiredRole: UserRole | UserRole[]) => boolean;
  updateUserProfile: (profileData: Partial<User>) => Promise<void>;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id" | "date">) => void;
  removeNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  redirectAfterLogin: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock notifications
const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    title: "System Update",
    message: "The system will undergo maintenance tonight from 2-4 AM.",
    date: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    isRead: false,
    type: "info",
  },
  {
    id: "2",
    title: "New Patient Admitted",
    message: "Patient John Doe has been admitted to Room A-101.",
    date: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    isRead: true,
    type: "success",
  },
];

const MOCK_USERS: (User & { password: string })[] = [
  {
    id: "1",
    name: "Super Admin",
    email: "superadmin@system.com",
    role: "superadmin",
    password: "superadmin123",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SA&background=%23E53935&textColor=white",
  },
  {
    id: "2",
    name: "Admin User",
    email: "admin@hospital.com",
    role: "admin",
    password: "admin123",
    hospitalId: "hosp-001",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=AU&background=%231A73E8&textColor=white",
  },
  {
    id: "3",
    name: "Nurse Smith",
    email: "nurse@hospital.com",
    role: "nurse",
    password: "nurse123",
    hospitalId: "hosp-001",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=NS&background=%2333C3F0&textColor=white",
  },
  {
    id: "4",
    name: "Family Member KNH",
    email: "family@knh.com",
    role: "kin",
    password: "family123",
    hospitalId: "hosp-002",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=FM&background=%234285F4&textColor=white",
  },
  {
    id: "5",
    name: "Finance Officer",
    email: "finance@hospital.com",
    role: "finance",
    password: "finance123",
    hospitalId: "hosp-001",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=FO&background=%23009688&textColor=white",
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedNotifications = localStorage.getItem("notifications");
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    } else {
      setNotifications(MOCK_NOTIFICATIONS);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  const redirectAfterLogin = () => {
    if (!user) return;
    const routes: Record<UserRole, string> = {
      superadmin: "/superadmin/dashboard",
      admin: "/admin/dashboard",
      nurse: "/nurse/patients",
      kin: "/kin/patient",
      finance: "/finance/bills",
    };
    navigate(routes[user.role]);
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const foundUser = MOCK_USERS.find(
        (user) => user.email === email && user.password === password
      );

      if (!foundUser) throw new Error("Invalid credentials");

      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem("user", JSON.stringify(userWithoutPassword));

      toast({
        title: "Login Successful",
        description: `Welcome back, ${foundUser.name}`,
      });

      // Use the navigator directly rather than redirectAfterLogin
      // This ensures we're using the user we just set
      const routes: Record<UserRole, string> = {
        superadmin: "/superadmin/dashboard",
        admin: "/admin/dashboard",
        nurse: "/nurse/patients",
        kin: "/kin/patient",
        finance: "/finance/bills",
      };
      navigate(routes[userWithoutPassword.role]);
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Login Failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
    window.location.href = "/";
  };

  const updateUserProfile = async (profileData: Partial<User>) => {
    if (!user) return Promise.reject(new Error("No user is logged in"));
    try {
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return Promise.resolve();
    } catch (error) {
      console.error("Profile update error:", error);
      return Promise.reject(error);
    }
  };

  const addNotification = (notification: Omit<Notification, "id" | "date">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      isRead: false,
    };
    setNotifications([newNotification, ...notifications]);
    toast({
      title: notification.title,
      description: notification.message,
    });
  };

  const removeNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const hasPermission = (requiredRole: UserRole | UserRole[]) => {
    if (!user) return false;
    return Array.isArray(requiredRole)
      ? requiredRole.includes(user.role)
      : user.role === requiredRole;
  };

  return (
    <AuthContext.Provider
      value={{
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
        redirectAfterLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
