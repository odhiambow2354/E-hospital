
import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const Settings = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [systemUpdates, setSystemUpdates] = useState(true);
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("en");
  const [autoLogout, setAutoLogout] = useState("30");
  const [systemName, setSystemName] = useState("Vistal Health Portal");
  const [appLogo, setAppLogo] = useState("");
  const [termsOfService, setTermsOfService] = useState("");
  const [privacyPolicy, setPrivacyPolicy] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Check if user is admin or superadmin
  const isAdmin = user?.role === 'admin';
  const isSuperAdmin = user?.role === 'superadmin';

  const handleSavePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords do not match",
        description: "Please ensure your new password and confirmation password match.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Password updated",
        description: "Your password has been updated successfully.",
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setIsSaving(false);
      // Redirect back to profile page
      navigate('/profile');
    }, 1000);
  };

  const handleSaveNotifications = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Notification settings saved",
        description: "Your notification preferences have been updated.",
      });
      setIsSaving(false);
      // Redirect back to profile page
      navigate('/profile');
    }, 1000);
  };

  const handleSaveSystemSettings = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "System settings saved",
        description: "Your system preferences have been updated.",
      });
      setIsSaving(false);
      // Redirect back to profile page
      navigate('/profile');
    }, 1000);
  };

  const handleSaveBrandingSettings = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Branding settings saved",
        description: "System branding has been updated successfully.",
      });
      setIsSaving(false);
    }, 1000);
  };

  const handleSaveLegalSettings = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Legal documents updated",
        description: "Terms of service and privacy policy have been updated.",
      });
      setIsSaving(false);
    }, 1000);
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>
        
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="mb-4 w-full max-w-lg grid grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            {(isAdmin || isSuperAdmin) && <TabsTrigger value="system">System</TabsTrigger>}
            {isSuperAdmin && <TabsTrigger value="branding">Branding</TabsTrigger>}
            {isSuperAdmin && <TabsTrigger value="legal">Legal</TabsTrigger>}
          </TabsList>
          
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input 
                    id="current-password" 
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)} 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input 
                    id="new-password" 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input 
                    id="confirm-password" 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button 
                  onClick={handleSavePassword} 
                  disabled={!currentPassword || !newPassword || !confirmPassword || isSaving}
                >
                  {isSaving ? "Saving..." : "Save Password"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Manage how and when you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="email-notifications">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive email notifications for important updates
                    </p>
                  </div>
                  <Switch 
                    id="email-notifications" 
                    checked={emailNotifications} 
                    onCheckedChange={setEmailNotifications} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="sms-notifications">SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive text messages for urgent alerts
                    </p>
                  </div>
                  <Switch 
                    id="sms-notifications" 
                    checked={smsNotifications}
                    onCheckedChange={setSmsNotifications} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="system-updates">System Updates</Label>
                    <p className="text-sm text-muted-foreground">
                      Be notified about system updates and maintenance
                    </p>
                  </div>
                  <Switch 
                    id="system-updates" 
                    checked={systemUpdates}
                    onCheckedChange={setSystemUpdates} 
                  />
                </div>
              </CardContent>
              <CardFooter className="justify-end">
                <Button onClick={handleSaveNotifications} disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Preferences"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          {(isAdmin || isSuperAdmin) && (
            <TabsContent value="system">
              <Card>
                <CardHeader>
                  <CardTitle>System Settings</CardTitle>
                  <CardDescription>
                    Configure system-wide settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="theme">System Theme</Label>
                    <Select value={theme} onValueChange={setTheme}>
                      <SelectTrigger id="theme">
                        <SelectValue placeholder="Select theme" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System Default</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="language">Default Language</Label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger id="language">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="sw">Swahili</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="auto-logout">Auto Logout Time (minutes)</Label>
                    <Select value={autoLogout} onValueChange={setAutoLogout}>
                      <SelectTrigger id="auto-logout">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button onClick={handleSaveSystemSettings} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save System Settings"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          )}

          {isSuperAdmin && (
            <TabsContent value="branding">
              <Card>
                <CardHeader>
                  <CardTitle>Branding Settings</CardTitle>
                  <CardDescription>
                    Customize the portal branding for all hospitals
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="system-name">System Name</Label>
                    <Input 
                      id="system-name" 
                      value={systemName}
                      onChange={(e) => setSystemName(e.target.value)} 
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="app-logo">Logo URL</Label>
                    <Input 
                      id="app-logo" 
                      value={appLogo}
                      placeholder="https://example.com/logo.png"
                      onChange={(e) => setAppLogo(e.target.value)} 
                    />
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button onClick={handleSaveBrandingSettings} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Branding"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          )}

          {isSuperAdmin && (
            <TabsContent value="legal">
              <Card>
                <CardHeader>
                  <CardTitle>Legal Documents</CardTitle>
                  <CardDescription>
                    Update terms of service and privacy policy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="terms-of-service">Terms of Service</Label>
                    <Textarea 
                      id="terms-of-service" 
                      rows={6}
                      value={termsOfService}
                      placeholder="Enter your terms of service text here..."
                      onChange={(e) => setTermsOfService(e.target.value)} 
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="privacy-policy">Privacy Policy</Label>
                    <Textarea 
                      id="privacy-policy" 
                      rows={6}
                      value={privacyPolicy}
                      placeholder="Enter your privacy policy text here..."
                      onChange={(e) => setPrivacyPolicy(e.target.value)} 
                    />
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button onClick={handleSaveLegalSettings} disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Legal Documents"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </AppShell>
  );
};

export default Settings;
