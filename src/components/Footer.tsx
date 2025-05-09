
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
    <footer className="py-2 px-4 border-t">
      <div className="container flex justify-between items-center">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} MedTrack. All rights reserved.
        </div>
        
        <div className="flex gap-4 text-xs text-muted-foreground">
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
