import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  QrCode, 
  Clock, 
  MapPin, 
  AlertTriangle, 
  User, 
  CheckCircle, 
  Coffee, 
  StopCircle, 
  ChevronLeft, 
  Menu, 
  Share2, 
  Download, 
  Users,
  Shield,
  Lock,
  Search,
  ArrowRight,
  EyeOff,
  X,
  LogOut,
  FileText,
  Settings,
  Bell,
  Send,
  Copy,
  Briefcase
} from 'lucide-react';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState('splash'); 
  const [userRole, setUserRole] = useState('none'); // owner, employee
  const [cameraMode, setCameraMode] = useState('start'); // start, end
  
  // App Data States
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isOnLunch, setIsOnLunch] = useState(false);
  const [showLunchModal, setShowLunchModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  
  // UI States for New Features
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginRoleMock, setLoginRoleMock] = useState('owner'); // For prototype testing only
  
  // Security & Flow States
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [securityModal, setSecurityModal] = useState(null); 

  // Timer Logic
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && !isOnLunch) {
      interval = setInterval(() => {
        setTimerSeconds(seconds => seconds + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isOnLunch]);

  // Format time helper
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Navigation Helpers
  const goHome = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
    setIsOnLunch(false);
    setSelectedEmployees([]);
    setSecurityModal(null);
    setShowShareSheet(false);
    setUserRole('none');
    setCurrentView('splash');
  };

  // --- COMPONENTS ---

  // 1. Wrapper for Mobile Frame
  const MobileFrame = ({ children, title, showBack = false, onBack, showSecurityTriggers = false, titleColor = "text-gray-800" }) => (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans relative">
      
      {/* Security Simulation Controls (Outside Phone for Demo) */}
      {showSecurityTriggers && (
        <div className="absolute right-4 top-4 bg-white p-4 rounded-lg shadow-md border border-orange-200 w-64 hidden lg:block animate-pulse-once">
          <h4 className="text-xs font-bold text-orange-600 uppercase mb-2 flex items-center gap-2">
            <Shield size={12} /> Security Lab
          </h4>
          <div className="space-y-2">
            <button 
              onClick={() => setSecurityModal('screenshot')}
              className="w-full text-xs bg-gray-100 hover:bg-red-50 hover:text-red-600 py-2 rounded px-2 text-left flex items-center gap-2 transition-colors"
            >
              <EyeOff size={14} /> Simulate OS Screenshot
            </button>
            <button 
              onClick={() => setSecurityModal('external-share')}
              className="w-full text-xs bg-gray-100 hover:bg-orange-50 hover:text-orange-600 py-2 rounded px-2 text-left flex items-center gap-2 transition-colors"
            >
              <Share2 size={14} /> Simulate External Share
            </button>
          </div>
        </div>
      )}

      <div className="w-full max-w-[375px] h-[812px] bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col relative border-4 border-gray-800">
        {/* Status Bar Area */}
        <div className="h-6 bg-black w-full flex justify-between px-6 items-center text-white text-[10px]">
          <span>9:41</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
            <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>
        
        {/* App Header (Hidden on splash) */}
        {title !== 'Launcher' && (
          <div className="h-14 border-b flex items-center justify-between px-4 bg-white z-10">
            <div className="flex items-center gap-2">
              {showBack && (
                <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full">
                  <ChevronLeft size={24} className="text-gray-600" />
                </button>
              )}
              <span className={`font-semibold truncate max-w-[150px] ${titleColor}`}>{title}</span>
            </div>
            {userRole !== 'none' && (
              <button onClick={goHome} className="p-2 text-gray-400 hover:text-red-500">
                <LogOut size={18} />
              </button>
            )}
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 relative">
          {children}
        </div>

        {/* --- SECURITY OVERLAYS --- */}
        
        {/* 1. Screenshot Block Overlay */}
        {securityModal === 'screenshot' && (
          <div className="absolute inset-0 z-50 backdrop-blur-xl bg-white/80 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 animate-bounce-small">
              <EyeOff size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Screenshots Disabled</h3>
            <p className="text-gray-500 text-sm mb-6">
              For security reasons, capturing screenshots of this app is not allowed to prevent unauthorized sharing.
            </p>
            <button 
              onClick={() => setSecurityModal(null)}
              className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold"
            >
              I Understand
            </button>
          </div>
        )}

        {/* 2. External Share Block Modal */}
        {securityModal === 'external-share' && (
          <div className="absolute inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center sm:p-6">
            <div className="bg-white w-full rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl animate-slide-up">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                <Lock size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">External Sharing Blocked</h3>
              <p className="text-gray-500 text-sm mb-6">
                External sharing is disabled. Please use the <strong>"Share Within App"</strong> feature.
              </p>
              <button 
                onClick={() => setSecurityModal(null)}
                className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold hover:bg-gray-200"
              >
                OK
              </button>
            </div>
          </div>
        )}

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full pointer-events-none z-10"></div>
      </div>
    </div>
  );

  // --- AUTHENTICATION FLOWS ---

  // 1. Splash / Launcher
  if (currentView === 'splash') {
    return (
      <MobileFrame title="Launcher">
        <div className="flex flex-col h-full items-center justify-center p-8 bg-white relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-50 rounded-full opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"></div>

          <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-200 mb-6 transform rotate-3">
            <QrCode className="text-white" size={48} />
          </div>
          
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Work Verifier</h1>
          <p className="text-gray-500 text-center mb-12 max-w-[200px]">Secure attendance and location tracking.</p>

          <div className="w-full space-y-4 z-10">
            <button 
              onClick={() => setCurrentView('login')}
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all"
            >
              Login
            </button>
            
            <button 
              onClick={() => setCurrentView('register')}
              className="w-full py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-xl font-bold hover:border-gray-300 transition-all"
            >
              Register <span className="text-xs font-normal text-gray-500 ml-1">(Admin)</span>
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // 2. Login Screen
  if (currentView === 'login') {
    return (
      <MobileFrame title="Sign In" showBack onBack={() => setCurrentView('splash')}>
        <div className="p-6 h-full flex flex-col">
          <div className="space-y-6 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email or Phone</label>
              <input 
                type="text" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="enter@email.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="••••••••"
              />
              <div className="flex justify-end mt-2">
                <button className="text-sm text-blue-600 font-medium">Forgot Password?</button>
              </div>
            </div>

            {/* PROTOTYPE ONLY: Role Simulator */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <p className="text-xs text-yellow-800 font-bold mb-2 uppercase tracking-wider flex items-center gap-1">
                <AlertTriangle size={12}/> Prototype Testing
              </p>
              <p className="text-xs text-gray-600 mb-2">Select which role to simulate upon login:</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => setLoginRoleMock('owner')}
                  className={`flex-1 py-2 text-xs rounded-lg border ${loginRoleMock === 'owner' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}
                >
                  Owner/Admin
                </button>
                <button 
                  onClick={() => setLoginRoleMock('employee')}
                  className={`flex-1 py-2 text-xs rounded-lg border ${loginRoleMock === 'employee' ? 'bg-green-600 text-white border-green-600' : 'bg-white border-gray-300'}`}
                >
                  Employee
                </button>
              </div>
            </div>
          </div>

          <div className="mt-auto pb-6">
            <button 
              onClick={() => {
                setUserRole(loginRoleMock);
                setCurrentView(loginRoleMock === 'owner' ? 'owner-dashboard' : 'employee-dashboard');
              }}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
            >
              Login
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // 3. Register Screen
  if (currentView === 'register') {
    return (
      <MobileFrame title="Create Account" showBack onBack={() => setCurrentView('splash')}>
        <div className="p-6 h-full flex flex-col">
           <div className="space-y-4 mt-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500" placeholder="Acme Construction" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500" placeholder="john@acme.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500" placeholder="Create password" />
            </div>
            
            <div className="flex items-start gap-2 mt-4">
              <div className="mt-0.5 w-4 h-4 border border-gray-300 rounded bg-white"></div>
              <p className="text-xs text-gray-500 leading-relaxed">
                By creating an account, you agree to our <span className="text-blue-600">Terms of Service</span> and <span className="text-blue-600">Privacy Policy</span>.
              </p>
            </div>
          </div>

          <div className="mt-auto pb-6">
            <button 
              onClick={() => {
                setUserRole('owner');
                setCurrentView('owner-dashboard');
              }}
              className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all"
            >
              Create Account
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // --- OWNER DASHBOARD & FLOWS ---

  // 4. Owner Dashboard
  if (currentView === 'owner-dashboard') {
    return (
      <MobileFrame title="Owner Dashboard" titleColor="text-blue-700" showSecurityTriggers={true}>
        <div className="p-4 space-y-6 pb-20">
          {/* Welcome Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Welcome, Admin</h2>
              <p className="text-xs text-gray-500">Acme Construction • Site Manager</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <User size={20} />
            </div>
          </div>

          {/* Main Actions Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Generate QR */}
            <button 
              onClick={() => setCurrentView('owner-generate')}
              className="col-span-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between group"
            >
              <div>
                <h3 className="font-bold text-lg">Generate QR</h3>
                <p className="text-blue-100 text-xs mt-1">Create code for today</p>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <QrCode size={20} />
              </div>
            </button>

            {/* Share QR */}
            <button 
              onClick={() => setShowShareSheet(true)}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-3 hover:border-blue-200 transition-all"
            >
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
                <Share2 size={20} />
              </div>
              <span className="text-sm font-bold text-gray-700">Share QR</span>
            </button>

            {/* View Reports */}
            <button className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-3 hover:border-blue-200 transition-all">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                <FileText size={20} />
              </div>
              <span className="text-sm font-bold text-gray-700">Reports</span>
            </button>

            {/* Settings */}
            <button className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-3 hover:border-blue-200 transition-all">
              <div className="w-10 h-10 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center">
                <Settings size={20} />
              </div>
              <span className="text-sm font-bold text-gray-700">Settings</span>
            </button>
          </div>

          {/* Recent Stats */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="text-sm font-bold text-gray-800 mb-4">Today's Overview</h3>
             <div className="space-y-4">
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                   <span className="text-sm text-gray-600">Active Employees</span>
                 </div>
                 <span className="font-mono font-bold text-gray-900">12</span>
               </div>
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                   <span className="text-sm text-gray-600">Pending Check-ins</span>
                 </div>
                 <span className="font-mono font-bold text-gray-900">4</span>
               </div>
             </div>
          </div>
        </div>

        {/* 5. Secure QR Sharing Bottom Sheet */}
        {showShareSheet && (
          <>
            <div className="absolute inset-0 bg-black/40 z-40 backdrop-blur-sm" onClick={() => setShowShareSheet(false)}></div>
            <div className="absolute bottom-0 left-0 w-full bg-white rounded-t-3xl z-50 p-6 animate-slide-up shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
              <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
              <h3 className="text-lg font-bold text-gray-900 mb-6">Share Secure QR</h3>
              
              <div className="space-y-3">
                <button 
                  onClick={() => { setShowShareSheet(false); setCurrentView('owner-select-employees'); }}
                  className="w-full p-4 flex items-center gap-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-600 group-hover:text-blue-700">
                    <Users size={20} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-800">Send to Employees</h4>
                    <p className="text-xs text-gray-500">Select from your team list</p>
                  </div>
                  <ArrowRight className="ml-auto text-gray-400" size={18} />
                </button>

                <button className="w-full p-4 flex items-center gap-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-purple-600 group-hover:text-purple-700">
                    <Send size={20} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-800">Broadcast to Team</h4>
                    <p className="text-xs text-gray-500">Notify all active users</p>
                  </div>
                </button>

                <button className="w-full p-4 flex items-center gap-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-600 group-hover:text-gray-700">
                    <Copy size={20} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-gray-800">Copy Secure Link</h4>
                    <p className="text-xs text-gray-500">Expires in 5 minutes</p>
                  </div>
                </button>
              </div>
              
              <button 
                onClick={() => setShowShareSheet(false)}
                className="w-full mt-6 py-3 bg-gray-100 text-gray-600 font-semibold rounded-xl"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </MobileFrame>
    );
  }

  // 3.1 Owner: Generate QR Form (Preserved functionality)
  if (currentView === 'owner-generate') {
    return (
      <MobileFrame title="New QR Code" showBack onBack={() => setCurrentView('owner-dashboard')}>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">QR Name / Site Location</label>
            <input type="text" placeholder="e.g. Site A - Downtown" className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Validity Duration</label>
             <div className="grid grid-cols-3 gap-3">
                <button className="py-2 border border-blue-500 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">1 Hour</button>
                <button className="py-2 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50">Today</button>
                <button className="py-2 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50">Custom</button>
             </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => setCurrentView('owner-qr-preview')}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200"
            >
              Create QR Code
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // 3.2 Owner: QR Preview (Secure) - Updated nav
  if (currentView === 'owner-qr-preview') {
    return (
      <MobileFrame 
        title="Secure QR" 
        showBack 
        onBack={() => setCurrentView('owner-generate')}
        showSecurityTriggers={true}
      >
        <div className="flex flex-col h-full p-6 items-center pt-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 mb-6 w-full max-w-xs relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 rotate-45 z-10">
                <span className="text-4xl font-bold text-gray-400 uppercase whitespace-nowrap">Internal Use Only</span>
            </div>
            
            <div className="w-full aspect-square bg-gray-900 rounded-xl flex items-center justify-center text-white relative mb-4">
              <QrCode size={140} className="opacity-90" />
              <div className="absolute inset-0 grid grid-cols-8 gap-1 p-4 opacity-30">
                 {[...Array(64)].map((_,i) => <div key={i} className={`rounded-full ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`}></div>)}
              </div>
            </div>
            <div className="text-center relative z-20">
              <h2 className="font-bold text-lg">Site A - Downtown</h2>
              <p className="text-xs text-orange-600 bg-orange-50 inline-block px-2 py-1 rounded mt-2 font-medium">
                Expires in 59:42
              </p>
            </div>
          </div>

          <div className="text-center mb-8 px-4">
             <p className="text-xs text-gray-500 bg-gray-100 py-2 px-3 rounded-lg inline-block">
                <Lock size={12} className="inline mb-1 mr-1" />
                This QR can only be shared inside the app.
             </p>
          </div>

          <div className="space-y-3 w-full">
            <button 
              onClick={() => setCurrentView('owner-select-employees')}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold flex justify-center gap-2 shadow-blue-200 shadow-lg"
            >
              <Users size={18} /> Share Within App
            </button>
            
            {/* In-Context Trigger for Security Demo */}
            <button 
              onClick={() => setSecurityModal('external-share')}
              className="w-full text-xs text-gray-400 py-2 mt-4 hover:text-gray-600 flex items-center justify-center gap-1"
            >
              <Share2 size={12} /> Try Native Share (Trigger Block)
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // 3.3 Owner: Select Employees
  if (currentView === 'owner-select-employees') {
    return (
      <MobileFrame title="Select Employees" showBack onBack={() => setCurrentView('owner-qr-preview')}>
        <div className="flex flex-col h-full">
            <div className="p-4 border-b bg-white">
               <div className="relative">
                  <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                  <input type="text" placeholder="Search name..." className="w-full bg-gray-100 py-2 pl-10 pr-4 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
               </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {['Sarah Jenkins', 'Mike Ross', 'Jessica Pearson', 'Harvey Specter'].map((name, i) => {
                    const isSelected = selectedEmployees.includes(name);
                    return (
                        <div 
                            key={i}
                            onClick={() => {
                                if(isSelected) setSelectedEmployees(prev => prev.filter(e => e !== name));
                                else setSelectedEmployees(prev => [...prev, name]);
                            }}
                            className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-100 bg-white'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                    <User size={18} />
                                </div>
                                <span className="font-medium text-gray-900">{name}</span>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}`}>
                                {isSelected && <CheckCircle size={14} className="text-white" />}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="p-4 bg-white border-t shadow-lg">
                <button 
                    onClick={() => setCurrentView('owner-share-success')}
                    disabled={selectedEmployees.length === 0}
                    className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${selectedEmployees.length > 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                    Share QR with {selectedEmployees.length || 0} Employees
                </button>
            </div>
        </div>
      </MobileFrame>
    );
  }

  // 3.4 Owner: Share Success
  if (currentView === 'owner-share-success') {
      return (
          <MobileFrame title="Success">
              <div className="flex flex-col h-full items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 animate-bounce-small">
                      <CheckCircle size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">QR Shared!</h2>
                  <p className="text-gray-500 mb-8">The secure QR code has been sent to {selectedEmployees.length} employees.</p>
                  
                  <button 
                    onClick={() => { setSelectedEmployees([]); setCurrentView('owner-dashboard'); }}
                    className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-black"
                  >
                    Go Back to Dashboard
                  </button>
              </div>
          </MobileFrame>
      )
  }

  // --- EMPLOYEE FLOWS ---

  // 7. Employee Dashboard
  if (currentView === 'employee-dashboard') {
    return (
      <MobileFrame title="Dashboard" titleColor="text-green-700" showSecurityTriggers={true}>
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
             <div>
                <h2 className="text-lg font-bold text-gray-900">Hello, Sarah</h2>
                <p className="text-xs text-gray-500">Employee ID: #88291</p>
             </div>
             <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center relative">
                <User size={20} />
                <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
             </div>
          </div>

          {/* 6. Notification Card */}
          <div 
            onClick={() => setCurrentView('emp-qr-task')}
            className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-5 rounded-2xl shadow-lg flex items-center justify-between cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-300">New Task</h3>
              </div>
              <p className="font-bold text-lg">QR Code Available</p>
              <p className="text-xs text-gray-400 mt-1">Assigned for today • Expires in 55m</p>
            </div>
            <div className="bg-white/10 p-3 rounded-full">
              <ArrowRight size={20} />
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Scan QR */}
            <button 
              onClick={() => setCurrentView('emp-scan')}
              className="bg-green-50 p-5 rounded-2xl border border-green-100 flex flex-col items-center gap-3 hover:bg-green-100 transition-colors"
            >
              <div className="w-12 h-12 bg-white text-green-600 rounded-full flex items-center justify-center shadow-sm">
                <Camera size={24} />
              </div>
              <span className="font-bold text-green-800">Scan QR</span>
            </button>

            {/* Work Logs */}
            <button className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-col items-center gap-3 hover:border-green-200 transition-colors">
              <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center">
                <Briefcase size={24} />
              </div>
              <span className="font-bold text-gray-700">Work Logs</span>
            </button>

            {/* Timer */}
            <button 
              onClick={() => setCurrentView('emp-timer')}
              className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-col items-center gap-3 hover:border-green-200 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center">
                <Clock size={24} />
              </div>
              <span className="font-bold text-gray-700">Timer</span>
            </button>

            {/* Profile */}
            <button className="bg-white p-5 rounded-2xl border border-gray-100 flex flex-col items-center gap-3 hover:border-green-200 transition-colors">
              <div className="w-12 h-12 bg-gray-50 text-gray-600 rounded-full flex items-center justify-center">
                <User size={24} />
              </div>
              <span className="font-bold text-gray-700">Profile</span>
            </button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // 4.1 Employee: QR Task (Internal Secure View)
  if (currentView === 'emp-qr-task') {
    return (
      <MobileFrame 
        title="Task Details" 
        showBack 
        onBack={() => setCurrentView('employee-dashboard')} 
        showSecurityTriggers={true}
      >
        <div className="flex flex-col h-full p-6 items-center">
           <div className="bg-white w-full p-6 rounded-2xl border shadow-lg mb-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full bg-blue-600 h-2"></div>
              
              <div className="flex flex-col items-center text-center">
                 <h2 className="font-bold text-xl text-gray-900 mb-1">Site A - Downtown</h2>
                 <p className="text-sm text-gray-500 mb-6">Assigned Internally</p>

                 <div className="w-48 h-48 bg-gray-900 rounded-xl flex items-center justify-center text-white relative mb-4">
                    <QrCode size={100} className="opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Lock className="text-white drop-shadow-md" size={32} />
                    </div>
                 </div>

                 <p className="text-xs bg-yellow-50 text-yellow-700 p-2 rounded w-full border border-yellow-100 mb-2">
                    <AlertTriangle size={12} className="inline mb-1 mr-1" />
                    This QR code is linked to your account. Do not share.
                 </p>
              </div>
           </div>

           <div className="w-full mt-auto mb-4">
              <button 
                onClick={() => { setCameraMode('start'); setCurrentView('emp-camera'); }}
                className="w-full bg-green-600 text-white py-4 rounded-xl font-bold shadow-xl shadow-green-200 flex items-center justify-center gap-2 animate-pulse-slow"
              >
                <Camera size={20} /> Open & Scan Now
              </button>
           </div>

           {/* Trigger for Security Demo */}
           <button 
              onClick={() => setSecurityModal('screenshot')}
              className="text-xs text-gray-400 py-2 hover:text-gray-600 flex items-center justify-center gap-1"
            >
              <EyeOff size={12} /> Simulate Screenshot Attempt
            </button>
        </div>
      </MobileFrame>
    );
  }

  // --- EXISTING SCANNER/CAMERA FLOWS ---

  // 6. Employee: Scanner (Mock)
  if (currentView === 'emp-scan') {
    return (
      <div className="w-full h-screen bg-black text-white relative flex flex-col items-center justify-center font-sans">
        <div className="absolute top-0 left-0 w-full p-4 pt-12 flex justify-between items-center z-20 bg-gradient-to-b from-black/50 to-transparent">
          <button onClick={() => setCurrentView('employee-dashboard')} className="p-2 bg-white/10 rounded-full">
            <ChevronLeft className="text-white" />
          </button>
          <span className="font-medium">Scan Job Site QR</span>
          <div className="w-10"></div>
        </div>
        <div className="w-full max-w-md aspect-[3/4] relative">
          <div 
            className="w-64 h-64 border-4 border-blue-400 rounded-3xl mx-auto mt-20 relative cursor-pointer group"
            onClick={() => { setCameraMode('start'); setCurrentView('emp-camera'); }}
          >
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-sm">
                <span className="text-sm font-bold">Click to Simulate Scan</span>
            </div>
          </div>
          <p className="text-center mt-8 text-gray-300 text-sm bg-black/50 py-2 px-4 rounded-full mx-auto w-max backdrop-blur-md">
            Align QR code within frame
          </p>
        </div>
      </div>
    );
  }

  // 7. Employee: Camera (Start/End)
  if (currentView === 'emp-camera') {
    return (
      <div className="w-full h-screen bg-gray-900 text-white relative flex flex-col font-sans">
         <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent z-20">
            <button onClick={() => setCurrentView(cameraMode === 'start' ? 'employee-dashboard' : 'emp-timer')} className="text-white text-sm">Cancel</button>
            <div className="bg-black/50 px-3 py-1 rounded-full text-xs flex items-center gap-2 backdrop-blur-md border border-white/10">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              GPS High Accuracy
            </div>
            <div className="w-10"></div>
         </div>
         <div className="flex-1 relative bg-gray-800 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20 pointer-events-none">
                <div className="border-r border-white/30"></div>
                <div className="border-r border-white/30"></div>
                <div className="border-r border-transparent"></div>
                <div className="border-b border-white/30 col-span-3"></div>
                <div className="border-b border-white/30 col-span-3"></div>
            </div>
            <div className="text-center pointer-events-none select-none">
               <Camera size={48} className="mx-auto opacity-20 mb-2" />
               <p className="text-white/40 text-sm">Camera View Simulation</p>
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-lg text-xs text-gray-300 border border-white/10 text-center">
               Live capture only. Gallery disabled.
            </div>
         </div>
         <div className="h-32 bg-black flex items-center justify-center gap-12 pb-6 relative">
            <button 
              onClick={() => {
                if (cameraMode === 'start') {
                  setIsTimerRunning(true);
                  setCurrentView('emp-timer');
                } else {
                  setCurrentView('emp-summary');
                }
              }}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <div className="w-16 h-16 bg-white rounded-full"></div>
            </button>
         </div>
         <div className="absolute bottom-36 w-full text-center pointer-events-none">
            <p className="text-yellow-400 text-sm font-medium drop-shadow-md">
              {cameraMode === 'start' ? 'Take Start Photo' : 'Take End Photo'}
            </p>
         </div>
      </div>
    );
  }

  // 8. Employee: Timer
  if (currentView === 'emp-timer') {
    return (
      <MobileFrame title="Current Session">
        <div className="flex flex-col h-full p-6 pb-10">
          <div className={`bg-white rounded-2xl shadow-sm border p-6 mb-6 text-center transition-colors ${isOnLunch ? 'border-orange-200 bg-orange-50' : 'border-blue-100'}`}>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${isOnLunch ? 'bg-orange-200 text-orange-800' : 'bg-green-100 text-green-800'}`}>
              <div className={`w-2 h-2 rounded-full ${isOnLunch ? 'bg-orange-600' : 'bg-green-600 animate-pulse'}`}></div>
              {isOnLunch ? 'On Break' : 'Working'}
            </div>
            <div className="text-6xl font-mono font-bold text-gray-900 mb-2">{formatTime(timerSeconds)}</div>
            <p className="text-gray-500 text-sm">Site A - Downtown</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-3 flex gap-3 items-center mb-8 opacity-75">
            <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center shrink-0"><User size={16} className="text-gray-500" /></div>
            <div className="flex-1 overflow-hidden">
              <div className="text-xs text-gray-500">Start Photo</div>
              <div className="text-xs font-medium truncate">09:41 AM • Lat: 45.321...</div>
            </div>
            <div className="text-green-600"><CheckCircle size={16} /></div>
          </div>
          <div className="flex-1"></div>
          <div className="space-y-4">
            {isOnLunch ? (
              <button onClick={() => setIsOnLunch(false)} className="w-full py-4 rounded-xl bg-gray-900 text-white font-semibold shadow-lg hover:bg-black flex items-center justify-center gap-2"><Clock size={20} /> Resume Work</button>
            ) : (
              <button onClick={() => setShowLunchModal(true)} className="w-full py-4 rounded-xl bg-orange-100 text-orange-800 font-semibold border border-orange-200 hover:bg-orange-200 flex items-center justify-center gap-2"><Coffee size={20} /> Pause for Lunch</button>
            )}
            <button 
              onClick={() => isOnLunch ? alert("Please resume work first.") : setShowEndModal(true)}
              className={`w-full py-4 rounded-xl font-semibold border flex items-center justify-center gap-2 ${isOnLunch ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-red-600 border-gray-200 hover:bg-red-50'}`}
            >
              <StopCircle size={20} /> End Work
            </button>
          </div>
        </div>

        {/* Lunch Modal */}
        {showLunchModal && (
          <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
            <div className="bg-white w-full rounded-2xl p-6 shadow-2xl">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 text-orange-600"><Coffee size={24} /></div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Start Lunch Break?</h3>
              <p className="text-gray-500 text-sm mb-6">The work timer will pause.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLunchModal(false)} className="flex-1 py-3 rounded-lg bg-gray-100 font-medium text-gray-700">Cancel</button>
                <button onClick={() => { setIsOnLunch(true); setShowLunchModal(false); }} className="flex-1 py-3 rounded-lg bg-orange-600 font-medium text-white">Pause Timer</button>
              </div>
            </div>
          </div>
        )}

        {/* End Modal */}
        {showEndModal && (
          <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
            <div className="bg-white w-full rounded-2xl p-6 shadow-2xl">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600"><Camera size={24} /></div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">End Work Shift?</h3>
              <p className="text-gray-500 text-sm mb-6">Live photo required to verify location.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowEndModal(false)} className="flex-1 py-3 rounded-lg bg-gray-100 font-medium text-gray-700">Cancel</button>
                <button onClick={() => { setShowEndModal(false); setCameraMode('end'); setCurrentView('emp-camera'); }} className="flex-1 py-3 rounded-lg bg-blue-600 font-medium text-white">Take Photo</button>
              </div>
            </div>
          </div>
        )}
      </MobileFrame>
    );
  }

  // 9. Summary
  if (currentView === 'emp-summary') {
    return (
      <MobileFrame title="Session Summary">
        <div className="flex flex-col h-full p-6">
          <div className="flex flex-col items-center justify-center py-8">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4"><CheckCircle size={32} /></div>
             <h2 className="text-2xl font-bold text-gray-900">Shift Submitted!</h2>
             <p className="text-gray-500">Your hours have been logged.</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
             <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-700">Total Duration</span>
                <span className="text-xl font-mono font-bold text-blue-600">{formatTime(timerSeconds)}</span>
             </div>
             <div className="p-4 space-y-4">
                <div className="flex gap-4">
                   <div className="flex-1">
                      <p className="text-xs text-gray-400 mb-1 uppercase font-bold">Start</p>
                      <div className="aspect-square bg-gray-200 rounded-lg relative overflow-hidden border"><div className="absolute inset-0 flex items-center justify-center text-gray-400"><User /></div></div>
                   </div>
                   <div className="flex-1">
                      <p className="text-xs text-gray-400 mb-1 uppercase font-bold">End</p>
                      <div className="aspect-square bg-gray-200 rounded-lg relative overflow-hidden border"><div className="absolute inset-0 flex items-center justify-center text-gray-400"><User /></div></div>
                   </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg flex items-start gap-2">
                   <MapPin size={16} className="text-blue-600 mt-0.5 shrink-0" />
                   <div><p className="text-xs font-bold text-blue-800">Location Verified</p><p className="text-xs text-blue-600">Both photos matched Site A.</p></div>
                </div>
             </div>
          </div>
          <div className="mt-auto pt-6">
             <button onClick={goHome} className="w-full py-4 bg-gray-900 text-white rounded-xl font-semibold">Done</button>
          </div>
        </div>
      </MobileFrame>
    );
  }

  return <div>Loading...</div>;
}