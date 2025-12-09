
import React, { useState, useEffect } from 'react';
import { User, Reminder, CalendarEvent, WeatherData } from '../types';
import { users, libraryLoans, libraryReservations, books, calendarEvents } from '../constants';
import TimeDisplay from './TimeDisplay';
import HeaderControls from './HeaderControls';
import WidgetsPanel from './WidgetsPanel';
import OverdueManagementPanel from './OverdueManagementPanel';
import CurrentLoansPanel from './CurrentLoansPanel';
import ReservationManagementPanel from './ReservationManagementPanel';
import DocumentsPanel from './DocumentsPanel';
import UsersPanel from './UsersPanel';
import NotificationsPanel from './NotificationsPanel';
import CameraControlPanel from './CameraControlPanel';
import TeamCommunicationPanel from './TeamCommunicationPanel';
import GeminiBar from './GeminiBar';
import SmithChatScreen from './SmithChatScreen';
import ProfileModal from './ProfileModal';
import LockScreen from './LockScreen';
import SettingsModal from './SettingsModal';
import ToastNotification from './ToastNotification';
import NotificationSidebar from './NotificationSidebar';
import MeetingRoomPanel from './MeetingRoomPanel';
import CanteenPanel from './CanteenPanel';
import LibraryPanel from './LibraryPanel'; // Import Library Panel
import weatherService from '../weatherService';

interface MainDashboardProps {
    user: User;
    onLogout: () => void;
    onRequestLogin: () => void;
    environment: string;
}

const MainDashboard: React.FC<MainDashboardProps> = ({ user, onLogout, onRequestLogin, environment }) => {
    // State
    const [currentUser, setCurrentUser] = useState<User>(user);
    const [activeView, setActiveView] = useState('dashboard');
    const [isLocking, setIsLocking] = useState(false);
    const [isLockScreenActive, setIsLockScreenActive] = useState(false);
    
    // Modals
    const [isProfileModalOpen, setProfileModalOpen] = useState(false);
    const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isNotificationPanelOpen, setIsNotificationPanelOpen] = useState(false);

    // Assistant State
    const [isAssistantActive, setAssistantActive] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [isTypingMode, setIsTypingMode] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [assistantReply, setAssistantReply] = useState<string | null>(null);
    const [userQuery, setUserQuery] = useState<string | null>(null);
    const [showWeatherInAssistant, setShowWeatherInAssistant] = useState(false);
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

    // Settings
    const [googleUser, setGoogleUser] = useState<any>(null); // Mock
    const [aiEndpoint, setAiEndpoint] = useState('');

    // Notifications/Toast
    const [toast, setToast] = useState<{ message: string; type: 'info' | 'error' } | null>(null);

    // Data Mocks
    const [reminders, setReminders] = useState<Reminder[]>([
        { id: 1, text: "Reunião de Conselho", time: "14:00", done: false, tag: "Importante" },
        { id: 2, text: "Aprovar orçamentos", time: "16:30", done: false, tag: "Financeiro" }
    ]);
    const [events, setEvents] = useState<CalendarEvent[]>(calendarEvents);

    // Initial weather fetch
    useEffect(() => {
        weatherService.getWeather().then(data => setWeatherData(data));
    }, []);

    // Update currentUser when prop changes
    useEffect(() => {
        setCurrentUser(user);
    }, [user]);

    const handlePowerClick = () => {
        setIsLocking(true);
        setTimeout(() => {
            setIsLockScreenActive(true);
            setIsLocking(false);
        }, 500);
    };

    const handleUnlock = (u: User, password: string) => {
        // Simple mock unlock
        if (u.id === currentUser.id) {
            setIsLockScreenActive(false);
            return true;
        }
        return false;
    };

    const handleToggleReminder = (id: number) => {
        setReminders(prev => prev.map(r => r.id === id ? { ...r, done: !r.done } : r));
    };
    
    const showToast = (message: string, type: 'info' | 'error' = 'info') => {
        setToast({ message, type });
    };

    const handleViewAllNotifications = () => {
        setIsNotificationPanelOpen(false);
        setActiveView('notifications');
    };

    // Assistant Handlers (Mock logic)
    const handleAssistantClose = () => {
        setAssistantActive(false);
        setAssistantReply(null);
        setUserQuery(null);
        setShowWeatherInAssistant(false);
    };

    const handleTextCommand = async (command: string) => {
        setUserQuery(command);
        setIsThinking(true);
        
        // Mock processing
        setTimeout(() => {
            setIsThinking(false);
            if (command.toLowerCase().includes('tempo') || command.toLowerCase().includes('clima')) {
                setShowWeatherInAssistant(true);
                setAssistantReply(`Aqui está a previsão do tempo para ${weatherData?.location || 'sua região'}.`);
            } else {
                setAssistantReply(`Entendi: "${command}". Como sou uma demonstração, não posso executar isso agora.`);
            }
        }, 1500);
    };

    const handleGoogleSignIn = () => {
        setGoogleUser({ name: 'Usuário Google', email: 'user@example.com', picture: 'https://via.placeholder.com/40' });
    };

    const handleGoogleSignOut = () => {
        setGoogleUser(null);
    };

    // Meeting Room Special View
    if (environment === 'Sala de Reuniões') {
        return (
            <MeetingRoomPanel 
                user={currentUser} 
                onLogout={onLogout} 
                onRequestLogin={onRequestLogin} 
            />
        );
    }

    // Canteen Special View
    if (environment === 'Cantina' || environment === 'Refeitório') {
        return (
            <CanteenPanel 
                user={currentUser} 
                onLogout={onLogout} 
                onRequestLogin={onRequestLogin} 
            />
        );
    }

    // Library Special View
    if (environment === 'Biblioteca') {
        return (
            <LibraryPanel 
                user={currentUser} 
                onLogout={onLogout} 
                onRequestLogin={onRequestLogin} 
            />
        );
    }

    return (
        <div className={`relative w-full h-full bg-gray-100 dark:bg-black transition-all duration-1000 overflow-hidden animate-in fade-in zoom-in-95 ${isLocking ? 'blur-md scale-95 opacity-50' : 'blur-0 scale-100 opacity-100'}`}>
            
             <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300 dark:from-gray-900 dark:via-black dark:to-gray-800 transition-colors duration-1000"></div>
                <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="absolute top-0 left-0 w-full z-20 p-6 flex justify-between items-start">
                <TimeDisplay />
                <HeaderControls 
                    user={currentUser} 
                    onProfileClick={() => setProfileModalOpen(true)}
                    onPowerClick={handlePowerClick}
                    onSettingsClick={() => setSettingsModalOpen(true)}
                    onChatClick={() => setIsChatOpen(true)}
                    isGuest={currentUser.registrationNumber === 'GUEST'}
                />
            </div>

            <div className="relative z-10 w-full h-full pt-28 pb-6 px-6">
                
                {activeView === 'dashboard' && (
                    <WidgetsPanel 
                        user={currentUser} 
                        reminders={reminders}
                        onToggleReminder={handleToggleReminder}
                        events={events}
                        onOpenNotifications={() => setIsNotificationPanelOpen(true)}
                        onOpenCameras={() => setActiveView('cameras')}
                        onOpenTeamChat={() => setActiveView('team_chat')}
                    />
                )}
                
                {activeView === 'overdueManagement' && (
                    <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                        <OverdueManagementPanel 
                            loans={libraryLoans} 
                            books={books} 
                            users={users} 
                            onBack={() => setActiveView('dashboard')}
                            showToast={showToast}
                        />
                    </div>
                )}
                
                 {activeView === 'currentLoansManagement' && (
                    <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                        <CurrentLoansPanel 
                            loans={libraryLoans} 
                            books={books} 
                            users={users} 
                            onBack={() => setActiveView('dashboard')}
                            showToast={showToast}
                        />
                    </div>
                )}

                {activeView === 'reservationManagement' && (
                    <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                         <ReservationManagementPanel
                            reservations={libraryReservations}
                            users={users}
                            onBack={() => setActiveView('dashboard')}
                            showToast={showToast}
                         />
                    </div>
                )}
                
                {activeView === 'documents' && (
                     <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                         <DocumentsPanel onBack={() => setActiveView('dashboard')} />
                     </div>
                )}

                {activeView === 'users' && (
                     <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                         <UsersPanel onBack={() => setActiveView('dashboard')} />
                     </div>
                )}

                {activeView === 'notifications' && (
                     <div className="w-full h-full bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                         <NotificationsPanel onBack={() => setActiveView('dashboard')} />
                     </div>
                )}

                {activeView === 'cameras' && (
                     <div className="w-full h-full bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                         <CameraControlPanel onBack={() => setActiveView('dashboard')} />
                     </div>
                )}

                {activeView === 'team_chat' && (
                     <div className="w-full h-full bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                         <TeamCommunicationPanel onBack={() => setActiveView('dashboard')} />
                     </div>
                )}

            </div>

            <div
                className="absolute bottom-0 left-0 w-40 h-40 z-20 cursor-default"
                onDoubleClick={() => setAssistantActive(true)}
                title="Clique duas vezes para chamar o Smith"
            />

            <GeminiBar 
                isActive={isAssistantActive && !isChatOpen} 
                isThinking={isThinking}
                isTypingMode={isTypingMode}
                transcript={transcript}
                reply={assistantReply}
                userQuery={userQuery}
                weatherData={showWeatherInAssistant ? weatherData : null}
                showWeather={showWeatherInAssistant}
                onClose={handleAssistantClose}
                onTextCommand={handleTextCommand}
                onModeSwitch={() => setIsTypingMode(!isTypingMode)}
            />

            {isChatOpen && (
                <SmithChatScreen 
                    onClose={() => setIsChatOpen(false)}
                    onSendMessage={handleTextCommand}
                    latestResponse={assistantReply}
                    isThinking={isThinking}
                />
            )}

            <ProfileModal 
                user={currentUser} 
                isOpen={isProfileModalOpen} 
                onClose={() => setProfileModalOpen(false)} 
                onLogout={onLogout}
                onLogin={onRequestLogin} 
            />

            <LockScreen 
                isActive={isLockScreenActive} 
                onUnlock={handleUnlock}
                allUsers={users}
                currentUser={currentUser}
            />
            
            <SettingsModal
                isOpen={isSettingsModalOpen}
                onClose={() => setSettingsModalOpen(false)}
                googleUser={googleUser}
                onGoogleSignIn={handleGoogleSignIn}
                onGoogleSignOut={handleGoogleSignOut}
                aiEndpoint={aiEndpoint}
                onSaveAiEndpoint={setAiEndpoint}
            />
            
            {toast && (
                <ToastNotification 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}

            <NotificationSidebar 
                isOpen={isNotificationPanelOpen} 
                onClose={() => setIsNotificationPanelOpen(false)}
                onViewAll={handleViewAllNotifications}
                // @ts-ignore
                onOpenChat={() => {
                    setIsNotificationPanelOpen(false);
                    setActiveView('team_chat');
                }}
            />
        </div>
    );
};

export default MainDashboard;
