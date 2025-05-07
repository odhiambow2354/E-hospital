
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPatient } from "@/services/api";
import { Patient } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

const VideoCall = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [callStatus, setCallStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  
  // Fetch patient data
  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) return;
      
      try {
        const patientData = await getPatient(id);
        setPatient(patientData);
      } catch (error) {
        console.error("Error fetching patient data:", error);
        toast({
          title: "Error",
          description: "Failed to load patient information",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatient();
  }, [id, toast]);
  
  // Simulated video call setup
  useEffect(() => {
    let localStream: MediaStream | null = null;
    
    const setupLocalVideo = async () => {
      try {
        // Request access to the user's camera and microphone
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        
        // Store the stream for cleanup on unmount
        localStream = stream;
        
        // Display the local video stream
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
        
        // Simulate connecting to a call
        setTimeout(() => {
          setCallStatus('connected');
          toast({
            title: "Connected",
            description: "You are now connected to the call",
          });
        }, 2000);
        
      } catch (error) {
        console.error("Error accessing media devices:", error);
        toast({
          title: "Camera Access Error",
          description: "Unable to access your camera or microphone",
          variant: "destructive",
        });
        setCallStatus('disconnected');
      }
    };
    
    setupLocalVideo();
    
    // Cleanup function to stop all media tracks when component unmounts
    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);
  
  const handleToggleMute = () => {
    setIsMuted(!isMuted);
    
    // In a real implementation, this would actually mute the audio track
    toast({
      title: isMuted ? "Microphone Enabled" : "Microphone Disabled",
      description: isMuted ? "Others can now hear you" : "Others can't hear you",
    });
  };
  
  const handleToggleVideo = () => {
    setIsVideoOff(!isVideoOff);
    
    // In a real implementation, this would actually disable the video track
    toast({
      title: isVideoOff ? "Camera Enabled" : "Camera Disabled",
      description: isVideoOff ? "Others can now see you" : "Others can't see you",
    });
  };
  
  const handleEndCall = () => {
    toast({
      title: "Call Ended",
      description: "You have disconnected from the call",
    });
    
    // Navigate back based on user role
    if (user?.role === 'nurse') {
      navigate(`/nurse/patients/${id}`);
    } else if (user?.role === 'kin') {
      navigate('/kin/patient');
    } else {
      navigate('/');
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-medium">
              {user?.role === 'nurse' 
                ? `Calling ${patient?.nextOfKin?.name || 'Next of Kin'}` 
                : `Calling ${patient?.name || 'Patient'}`}
            </h1>
            <p className="text-xs text-gray-400">
              {callStatus === 'connecting' 
                ? 'Connecting...' 
                : callStatus === 'connected' 
                  ? 'Connected' 
                  : 'Disconnected'}
            </p>
          </div>
        </div>
        <div className="text-sm bg-gray-700 px-3 py-1 rounded-full">
          {callStatus === 'connected' && (
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 bg-green-500 rounded-full"></span>
              Live
            </span>
          )}
        </div>
      </header>
      
      {/* Main call area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Remote video (full-screen) */}
        <div className="relative flex-1 bg-black flex items-center justify-center">
          {callStatus === 'connected' ? (
            <div className="h-full w-full relative flex items-center justify-center">
              {/* Placeholder for remote video */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                <div className="rounded-full bg-gray-700 h-32 w-32 flex items-center justify-center text-white text-6xl">
                  {user?.role === 'nurse' 
                    ? patient?.nextOfKin?.name?.charAt(0) || 'K'
                    : patient?.name?.charAt(0) || 'P'}
                </div>
              </div>
              <video 
                ref={remoteVideoRef} 
                className="h-full w-full object-cover" 
                autoPlay 
                playsInline
              />
            </div>
          ) : (
            <div className="text-center text-white space-y-3">
              <div className="h-16 w-16 mx-auto rounded-full bg-gray-700 flex items-center justify-center">
                {callStatus === 'connecting' ? (
                  <div className="h-8 w-8 border-4 border-t-white border-r-transparent border-b-white border-l-transparent rounded-full animate-spin"></div>
                ) : (
                  <PhoneOff className="h-8 w-8" />
                )}
              </div>
              <p className="text-xl font-medium">
                {callStatus === 'connecting' 
                  ? 'Connecting...' 
                  : 'Call ended'}
              </p>
            </div>
          )}
          
          {/* Local video (picture-in-picture) */}
          <div className={cn(
            "absolute bottom-4 right-4 w-40 h-30 overflow-hidden rounded-lg shadow-lg transition-opacity duration-300",
            isVideoOff ? "opacity-50" : "opacity-100"
          )}>
            <video 
              ref={localVideoRef} 
              className={cn(
                "h-full w-full object-cover", 
                isVideoOff ? "invisible" : "visible"
              )} 
              autoPlay 
              muted 
              playsInline
            />
            {isVideoOff && (
              <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                <div className="rounded-full bg-gray-700 h-12 w-12 flex items-center justify-center text-white text-xl">
                  {user?.name?.charAt(0) || 'U'}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Call controls */}
        <div className="bg-gray-800 p-4 flex justify-center">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="icon" 
              className={cn(
                "rounded-full h-12 w-12", 
                isMuted ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-transparent"
              )} 
              onClick={handleToggleMute}
            >
              {isMuted ? <MicOff /> : <Mic />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className={cn(
                "rounded-full h-12 w-12", 
                isVideoOff ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-transparent"
              )} 
              onClick={handleToggleVideo}
            >
              {isVideoOff ? <VideoOff /> : <Video />}
            </Button>
            <Button 
              variant="destructive" 
              size="icon" 
              className="rounded-full h-14 w-14" 
              onClick={handleEndCall}
            >
              <PhoneOff />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;
