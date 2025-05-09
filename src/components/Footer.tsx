
import { useIsMobile } from "@/hooks/use-mobile";

export function Footer() {
  const isMobile = useIsMobile();
  
  if (isMobile) {
    // Show only copyright on mobile
    return (
      <footer className="py-2 px-4 text-center text-xs text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} MedTrack. All rights reserved.</p>
      </footer>
    );
  }
  
  return (
    <footer className="py-3 px-4 border-t">
      <div className="container flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} MedTrack. All rights reserved.
        </div>
        
        <div className="flex flex-row flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Security</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
