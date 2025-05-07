
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Bell, X } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const Notifications = () => {
  const { notifications, removeNotification, markNotificationAsRead } = useAuth();
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const unreadCount = notifications.filter(notification => !notification.isRead).length;

  const handleNotificationClick = (id: string) => {
    markNotificationAsRead(id);
    // You could also navigate or show details here
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation(); // Prevent notification click handler from firing
    removeNotification(id);
    toast({
      title: "Notification deleted",
      description: "The notification has been removed.",
    });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="border-b border-gray-200 p-3 font-medium">
          Notifications
        </div>
        <ScrollArea className="h-[300px]">
          {notifications.length > 0 ? (
            <div>
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start border-b border-gray-100 p-4 cursor-pointer hover:bg-gray-50 ${
                    !notification.isRead ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => handleNotificationClick(notification.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <h4 className={`text-sm font-medium ${!notification.isRead ? 'text-blue-600' : ''}`}>
                        {notification.title}
                      </h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 -mr-1 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
                        onClick={(e) => handleDelete(e, notification.id)}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <p className="mt-1 text-xs text-gray-600">{notification.message}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {format(new Date(notification.date), 'MMM d, h:mm a')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center">
              <p className="text-sm text-gray-500">No notifications</p>
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default Notifications;
