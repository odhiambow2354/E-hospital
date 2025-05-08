
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { NavigationMenu, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu';
import { Bell, LogOut, Menu, Settings, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { user, logout, hasPermission } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(2); // Example notification count
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="container flex h-14 md:h-16 items-center justify-between px-3 md:px-4">
          <div className="flex items-center gap-2 md:gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden" 
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X /> : <Menu />}
            </Button>
            
            <Link to="/" className="flex items-center gap-2">
              <span className="text-lg md:text-xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">HealthLink</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-1 md:gap-4">
            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList>
                {hasPermission('admin') && (
                  <Link to="/admin/dashboard" className="px-3 md:px-4 py-2 text-sm font-medium hover:text-primary">
                    Dashboard
                  </Link>
                )}
                
                {hasPermission('admin') && (
                  <Link to="/admin/patients" className="px-3 md:px-4 py-2 text-sm font-medium hover:text-primary">
                    Patients
                  </Link>
                )}
                
                {hasPermission('nurse') && (
                  <Link to="/nurse/patients" className="px-3 md:px-4 py-2 text-sm font-medium hover:text-primary">
                    Patients
                  </Link>
                )}
                
                {hasPermission('kin') && (
                  <Link to="/kin/patient" className="px-3 md:px-4 py-2 text-sm font-medium hover:text-primary">
                    Patient
                  </Link>
                )}
              </NavigationMenuList>
            </NavigationMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {notificationCount > 0 && (
                    <Badge variant="destructive" className="h-4 md:h-5 w-4 md:w-5 absolute -top-1 -right-1 flex items-center justify-center p-0 text-[10px]">
                      {notificationCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[280px] md:w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-80 overflow-auto">
                  <div className="p-3 hover:bg-accent cursor-pointer border-b">
                    <p className="font-medium text-sm">Patient Alert</p>
                    <p className="text-xs text-muted-foreground">John Doe needs attention in Room 302</p>
                    <p className="text-xs text-muted-foreground mt-1">10 mins ago</p>
                  </div>
                  <div className="p-3 hover:bg-accent cursor-pointer">
                    <p className="font-medium text-sm">System Update</p>
                    <p className="text-xs text-muted-foreground">New records imported</p>
                    <p className="text-xs text-muted-foreground mt-1">2 hrs ago</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="justify-center cursor-pointer text-xs md:text-sm">
                  View all
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-7 w-7 md:h-8 md:w-8">
                    <AvatarImage src={user?.avatar} alt={user?.name || 'User'} />
                    <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex w-full cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex w-full cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      
      {/* Mobile Sidebar */}
      <div className={cn(
        "fixed inset-0 z-30 bg-background transform md:hidden",
        sidebarOpen 
          ? "translate-x-0 transition-transform ease-in-out duration-300" 
          : "-translate-x-full transition-transform ease-in-out duration-300"
      )}>
        <div className="flex flex-col h-full pt-16 px-4 pb-4 overflow-y-auto">
          <nav className="flex flex-col space-y-1">
            {hasPermission('admin') && (
              <>
                <Link 
                  to="/admin/dashboard" 
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/admin/patients" 
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
                >
                  Patients
                </Link>
              </>
            )}
            
            {hasPermission('nurse') && (
              <Link 
                to="/nurse/patients" 
                onClick={() => setSidebarOpen(false)}
                className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
              >
                Patients
              </Link>
            )}
            
            {hasPermission('kin') && (
              <Link 
                to="/kin/patient" 
                onClick={() => setSidebarOpen(false)}
                className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
              >
                Patient
              </Link>
            )}
            
            <Link 
              to="/profile" 
              onClick={() => setSidebarOpen(false)}
              className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
            >
              Profile
            </Link>
            
            <Link 
              to="/settings" 
              onClick={() => setSidebarOpen(false)}
              className="flex items-center py-2 px-3 rounded-md hover:bg-accent"
            >
              Settings
            </Link>
          </nav>
        </div>
      </div>
      
      {/* Main Content */}
      <main className="flex-1">
        <div className="container py-3 md:py-6 px-3 md:px-6">
          {children}
        </div>
      </main>
    </div>
  );
}
