
import React, { useRef, useState, useEffect } from 'react';
import { HandLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { HandCursor as HandCursorType, LoadingState, User } from './types';
import { GUEST_USER } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import AuthScreen from './components/AuthScreen';
import TransitionScreen from './components/TransitionScreen';
import MainDashboard from './components/MainDashboard';
import EnvironmentSelector from './components/EnvironmentSelector';
import UserModeSelector from './components/UserModeSelector';
import { HandCursor } from './components/HandCursor';
import { VideoFeed } from './components/VideoFeed';
import { ThemeProvider } from './contexts/ThemeContext';

// Helper function to find the nearest scrollable parent
const findScrollableParent = (element: Element | null): HTMLElement | Window | null => {
  let current = element;
  while (current) {
    if (current instanceof HTMLElement) {
      const style = window.getComputedStyle(current);
      const overflowY = style.overflowY;
      const overflowX = style.overflowX;
      const isScrollable = 
        (overflowY === 'auto' || overflowY === 'scroll' || overflowX === 'auto' || overflowX === 'scroll') &&
        (current.scrollHeight > current.clientHeight || current.scrollWidth > current.clientWidth);
        
      if (isScrollable) return current;
    }
    current = current.parentElement;
  }
  // If no specific container is found, allow scrolling the window if needed
  return window.document.body.scrollHeight > window.innerHeight ? window : null;
};

// Tempo de inatividade para resetar (1 minuto)
// Modified: Only resets if still in setup phase, not if in Guest Mode dashboard
const INACTIVITY_TIMEOUT = 60000;

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Cursor State agora controla apenas ESTADOS LÓGICOS (ativo/pinçando), não a posição X/Y
  // Isso evita re-renderizações massivas a cada frame
  const [cursorState, setCursorState] = useState<HandCursorType>({ x: 0, y: 0, isPinching: false, active: false });
  const cursorDOMRef = useRef<HTMLDivElement>(null); // Referência direta ao elemento DOM do cursor

  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.READY);
  
  // App Flow State
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);
  const [selectedEnvironment, setSelectedEnvironment] = useState<string | null>(null);
  const [showAuthScreen, setShowAuthScreen] = useState(false); // Controls main flow auth screen
  const [user, setUser] = useState<User | null>(null);
  const [showTransition, setShowTransition] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false); // New state to control Auth Modal (from dashboard)
  
  // MediaPipe Refs
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);
  const requestRef = useRef<number>(0);
  const lastVideoTimeRef = useRef<number>(-1);

  // Audio Ref for Click Sound
  const audioContextRef = useRef<AudioContext | null>(null);

  // Interaction State Refs (for event dispatching)
  // Armazena a posição "Real" (física) do cursor para lógica
  const lastCursorRef = useRef<{ x: number, y: number, isPinching: boolean }>({ x: 0, y: 0, isPinching: false });
  
  // Scroll & Drag Logic Refs
  const dragRef = useRef<{
    isDragging: boolean;
    startX: number;
    startY: number;
    initialScrollLeft: number;
    initialScrollTop: number;
    target: HTMLElement | Window | null;
    totalMovement: number; // To distinguish between click and drag
  }>({
    isDragging: false,
    startX: 0,
    startY: 0,
    initialScrollLeft: 0,
    initialScrollTop: 0,
    target: null,
    totalMovement: 0
  });

  // --- Sound Initialization ---
  useEffect(() => {
      const initAudio = () => {
          try {
              const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
              const ctx = new AudioContextClass();
              audioContextRef.current = ctx;
          } catch (e) {
              console.warn("Failed to initialize spatial audio", e);
          }
      };
      initAudio();
  }, []);

  // Procedural "Pop" Sound (Vision Pro Style - Deep & Subtle)
  // Non-blocking fire-and-forget implementation
  const playClickSound = () => {
      try {
          if (!audioContextRef.current) return;
          const ctx = audioContextRef.current;

          // Ensure context is running (browsers pause audio context until user gesture)
          if (ctx.state === 'suspended') {
              ctx.resume().catch(() => {});
          }

          const t = ctx.currentTime;
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();

          // Frequency Sweep - Grave e Profundo (Deep Thud)
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(150, t);
          oscillator.frequency.exponentialRampToValueAtTime(40, t + 0.12);

          // Amplitude Envelope - Suave e Baixo
          gainNode.gain.setValueAtTime(0, t);
          gainNode.gain.linearRampToValueAtTime(0.2, t + 0.02); 
          gainNode.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);

          oscillator.start(t);
          oscillator.stop(t + 0.12);
      } catch (e) {
          // Fail silently to avoid interrupting UI thread
      }
  };

  // Helper to detect interactive elements
  const isInteractive = (element: Element | null): boolean => {
      if (!element) return false;
      const el = element as HTMLElement;
      
      // Check for pointer cursor
      const style = window.getComputedStyle(el);
      if (style.cursor === 'pointer') return true;

      // Check tag names
      const tagName = el.tagName.toLowerCase();
      if (['button', 'a', 'input', 'select', 'textarea'].includes(tagName)) return true;

      // Check roles
      const role = el.getAttribute('role');
      if (role === 'button' || role === 'link' || role === 'menuitem') return true;

      // Check event handlers (heuristic)
      if (el.onclick || el.getAttribute('data-clickable') === 'true') return true;

      // Check parents recursively (up to 3 levels for performance)
      let parent = el.parentElement;
      let depth = 0;
      while (parent && depth < 3) {
          if (parent.tagName.toLowerCase() === 'button' || parent.tagName.toLowerCase() === 'a') return true;
          if (window.getComputedStyle(parent).cursor === 'pointer') return true;
          parent = parent.parentElement;
          depth++;
      }

      return false;
  };

  // --- Inactivity Timer Logic ---
  useEffect(() => {
    // Only timeout if NOT logged in (even as guest) AND not in welcome screen
    if (user || !hasSeenWelcome || !selectedEnvironment) return;

    let timeoutId: any;

    const resetToWelcome = () => {
        // Only reset if we are actually past the welcome screen to avoid loop
        if (hasSeenWelcome) {
            setHasSeenWelcome(false);
            setSelectedEnvironment(null);
            setShowAuthScreen(false);
            // Optional: Could play a sound here or fade out
        }
    };

    const startTimer = () => {
        timeoutId = setTimeout(resetToWelcome, INACTIVITY_TIMEOUT);
    };

    const resetTimer = () => {
        clearTimeout(timeoutId);
        startTimer();
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => window.addEventListener(event, resetTimer));

    startTimer();

    return () => {
        clearTimeout(timeoutId);
        events.forEach(event => window.removeEventListener(event, resetTimer));
    };
  }, [user, hasSeenWelcome, selectedEnvironment]); // Re-run when these states change

  // --- Initialization ---

  useEffect(() => {
    const init = async () => {
      try {
        // 1. Setup Camera with Fallback (Background)
        try {
            const constraints = { video: { facingMode: "user", width: 640, height: 480, frameRate: { ideal: 30 } } };
            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              // Wait for video to be ready
              await new Promise<void>((resolve) => {
                 if (videoRef.current) {
                     videoRef.current.onloadedmetadata = () => {
                         videoRef.current?.play().then(() => resolve()).catch(() => resolve());
                     };
                 } else {
                     resolve();
                 }
              });
            }
        } catch (cameraError) {
            console.warn("Camera access denied or not available. Running in no-tracking mode.", cameraError);
        }

        // 2. Setup MediaPipe (Background)
        try {
            const vision = await FilesetResolver.forVisionTasks(
              "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
            );
            
            handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
              baseOptions: {
                modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                delegate: "CPU" // CPU for max compatibility
              },
              runningMode: "VIDEO",
              numHands: 1,
              minHandDetectionConfidence: 0.3,
              minHandPresenceConfidence: 0.3,
              minTrackingConfidence: 0.3
            });
        } catch (visionError) {
            console.error("Vision system initialization failed", visionError);
        }
        
        // Ensure we are ready
        setLoadingState(LoadingState.READY);
      } catch (error) {
        console.error("Critical initialization error:", error);
        setLoadingState(LoadingState.READY); 
      }
    };

    const safetyTimer = setTimeout(() => {
        if (loadingState === LoadingState.INITIALIZING) {
            console.warn("Initialization timed out. Forcing UI load.");
            setLoadingState(LoadingState.READY);
        }
    }, 3000);

    init();
    
    return () => clearTimeout(safetyTimer);
  }, []);

  // --- Tracking Loop ---

  const loop = () => {
    if (videoRef.current && handLandmarkerRef.current && videoRef.current.readyState >= 2 && !videoRef.current.paused) {
      const video = videoRef.current;
      const now = performance.now();

      // Throttle slightly to prevent CPU overload
      if (now - lastVideoTimeRef.current >= 30) { 
        lastVideoTimeRef.current = now;
        
        const results = handLandmarkerRef.current.detectForVideo(video, now);
        
        if (results.landmarks.length > 0) {
          // console.log("Hand Detected!"); 

          const landmarks = results.landmarks[0];
          
          // Index finger tip (8) and Thumb tip (4)
          const indexTip = landmarks[8];
          const thumbTip = landmarks[4];

          // Calculate screen coordinates (mirrored X)
          const rawX = (1 - indexTip.x) * window.innerWidth;
          const rawY = indexTip.y * window.innerHeight;

          // --- ALGORITMO DE SUAVIZAÇÃO (LERP) ---
          const prevX = lastCursorRef.current.x;
          const prevY = lastCursorRef.current.y;
          
          const smoothFactor = 0.2; // Slightly responsive for CPU mode
          
          const x = prevX + (rawX - prevX) * smoothFactor;
          const y = prevY + (rawY - prevY) * smoothFactor;

          // --- PINCH LOGIC ---
          const dx = (1 - indexTip.x) - (1 - thumbTip.x);
          const dy = indexTip.y - thumbTip.y;
          const distance = Math.sqrt(dx*dx + dy*dy);
          
          const isPinching = distance < 0.06;

          // --- ATUALIZAÇÃO VISUAL OTIMIZADA ---
          if (cursorDOMRef.current) {
              cursorDOMRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
              // Ensure cursor is visible when tracking
              if (cursorDOMRef.current.style.visibility !== 'visible') {
                  cursorDOMRef.current.style.visibility = 'visible';
              }
          }

          // Dispatch Synthetic Events to control the UI
          handleSyntheticEvents(x, y, isPinching);

          const prevPinch = lastCursorRef.current.isPinching;
          if (prevPinch !== isPinching || !cursorState.active) {
             setCursorState(prev => ({ ...prev, x, y, isPinching, active: true }));
             if (!cursorState.active) document.body.classList.add('tracking-active');
          }

          lastCursorRef.current = { x, y, isPinching };

        } else {
           if (cursorState.active) {
               setCursorState(prev => ({ ...prev, active: false }));
               document.body.classList.remove('tracking-active');
               
               if (cursorDOMRef.current) {
                   cursorDOMRef.current.style.visibility = 'hidden';
               }

               if (dragRef.current.isDragging) {
                  handleDragEnd(lastCursorRef.current.x, lastCursorRef.current.y);
               }
           }
        }
      }
    }
    requestRef.current = requestAnimationFrame(loop);
  };

  // --- Synthetic Event Logic (The Virtual Mouse & Scroll) ---

  const dispatchMouseEvent = (type: string, x: number, y: number, target: Element | null) => {
      if (!target) return;
      const event = new MouseEvent(type, {
          view: window,
          bubbles: true,
          cancelable: true,
          clientX: x,
          clientY: y,
          button: 0,
          buttons: type === 'mousedown' || (type === 'mousemove' && lastCursorRef.current.isPinching) ? 1 : 0
      });
      target.dispatchEvent(event);
  };

  const handleDragStart = (x: number, y: number, target: Element | null) => {
      const scrollableParent = findScrollableParent(target);
      
      let initialScrollLeft = 0;
      let initialScrollTop = 0;

      if (scrollableParent instanceof Window) {
          initialScrollLeft = window.scrollX;
          initialScrollTop = window.scrollY;
      } else if (scrollableParent instanceof HTMLElement) {
          initialScrollLeft = scrollableParent.scrollLeft;
          initialScrollTop = scrollableParent.scrollTop;
      }

      dragRef.current = {
          isDragging: true,
          startX: x,
          startY: y,
          initialScrollLeft,
          initialScrollTop,
          target: scrollableParent,
          totalMovement: 0
      };

      dispatchMouseEvent('mousedown', x, y, target);
  };

  const handleDragMove = (x: number, y: number, target: Element | null) => {
      // 1. Calculate deltas
      const dx = x - dragRef.current.startX;
      const dy = y - dragRef.current.startY;
      
      dragRef.current.totalMovement += Math.abs(x - lastCursorRef.current.x) + Math.abs(y - lastCursorRef.current.y);

      const scrollTarget = dragRef.current.target;
      const scrollMultiplier = 1.5; 

      if (scrollTarget) {
          if (scrollTarget instanceof Window) {
              window.scrollTo(
                  dragRef.current.initialScrollLeft - dx * scrollMultiplier,
                  dragRef.current.initialScrollTop - dy * scrollMultiplier
              );
          } else if (scrollTarget instanceof HTMLElement) {
              scrollTarget.scrollLeft = dragRef.current.initialScrollLeft - dx * scrollMultiplier;
              scrollTarget.scrollTop = dragRef.current.initialScrollTop - dy * scrollMultiplier;
          }
      }

      dispatchMouseEvent('mousemove', x, y, target);
  };

  const handleDragEnd = (x: number, y: number) => {
      const target = document.elementFromPoint(x, y);
      
      dispatchMouseEvent('mouseup', x, y, target);
      
      if (dragRef.current.totalMovement < 20) {
          // Check if interactive before playing sound
          if (target && isInteractive(target)) {
              playClickSound();
          }
          
          dispatchMouseEvent('click', x, y, target);
          
          if (target instanceof HTMLElement) {
              target.focus();
          }
      }

      dragRef.current = {
          isDragging: false,
          startX: 0,
          startY: 0,
          initialScrollLeft: 0,
          initialScrollTop: 0,
          target: null,
          totalMovement: 0
      };
  };

  const handleSyntheticEvents = (x: number, y: number, isPinching: boolean) => {
      const targetElement = document.elementFromPoint(x, y);
      const wasPinching = lastCursorRef.current.isPinching;

      if (isPinching && !wasPinching) {
          handleDragStart(x, y, targetElement);
      } 
      else if (isPinching && wasPinching) {
          handleDragMove(x, y, targetElement);
      }
      else if (!isPinching && wasPinching) {
          handleDragEnd(x, y);
      }
      else {
          dispatchMouseEvent('mousemove', x, y, targetElement);
      }
  };


  // --- Handlers for SmithOS ---

  const handleLogout = () => {
      setUser(null);
      setHasSeenWelcome(true); 
      setSelectedEnvironment(null); // Reset full flow
      setShowAuthScreen(false);
      setIsAuthOpen(false);
  };
  
  const handleLogin = (loggedInUser: User) => {
      setUser(loggedInUser);
      setShowAuthScreen(false); // Close main auth screen
      setIsAuthOpen(false); // Close overlay auth if open
      setShowTransition(true); 
  };
  
  const handleEnterSystem = () => {
      setHasSeenWelcome(true);
  };

  const handleEnvironmentSelect = (env: string) => {
      setSelectedEnvironment(env);
      playClickSound();
      // NOTE: Now we wait for UserModeSelector, so we DO NOT set user here
  };

  const handleUserModeSelect = (mode: 'guest' | 'login') => {
      playClickSound();
      if (mode === 'guest') {
          setUser(GUEST_USER);
          setShowTransition(true);
      } else {
          setShowAuthScreen(true);
      }
  };

  const handleUserModeCancel = () => {
      playClickSound();
      setSelectedEnvironment(null); // Go back to environment selection
  };

  const handleTransitionComplete = () => {
      setShowTransition(false);
  };

  const handleRequestLogin = () => {
      playClickSound();
      setIsAuthOpen(true);
  };

  return (
    <ThemeProvider>
      <div className="relative w-screen h-screen overflow-hidden bg-black text-white selection:bg-cyan-500/30">
        <VideoFeed 
            ref={videoRef} 
            className="absolute top-0 left-0 w-full h-full object-cover opacity-0 pointer-events-none -z-50"
        />
        
        {/* Always render cursor, control visibility via style in loop */}
        <HandCursor ref={cursorDOMRef} cursor={cursorState} />

        {loadingState === LoadingState.INITIALIZING && (
          <div className="flex items-center justify-center h-full">...</div>
        )}

        {loadingState === LoadingState.READY && (
           <>
              {!hasSeenWelcome && <WelcomeScreen onEnter={() => { playClickSound(); handleEnterSystem(); }} />}
              
              {hasSeenWelcome && !selectedEnvironment && <EnvironmentSelector onSelect={handleEnvironmentSelect} />}

              {/* User Mode Selection Step - Apple Style Popup */}
              {hasSeenWelcome && selectedEnvironment && !user && !showAuthScreen && (
                  <UserModeSelector 
                    onSelectMode={handleUserModeSelect} 
                    onCancel={handleUserModeCancel} 
                  />
              )}

              {/* Main Flow Auth Screen */}
              {hasSeenWelcome && selectedEnvironment && !user && showAuthScreen && (
                  <AuthScreen 
                    onLogin={(u) => { playClickSound(); handleLogin(u); }} 
                    selectedEnvironment={selectedEnvironment}
                  />
              )}

              {/* Authentication Overlay (On Demand from Dashboard) */}
              {isAuthOpen && (
                  <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm animate-fade-in">
                      <button 
                        onClick={() => setIsAuthOpen(false)}
                        className="absolute top-6 right-6 z-[101] text-white/50 hover:text-white p-2"
                      >
                        ✕ Cancelar
                      </button>
                      <AuthScreen onLogin={(u) => { playClickSound(); handleLogin(u); }} />
                  </div>
              )}
              
              {showTransition && user && <TransitionScreen user={user} onComplete={handleTransitionComplete} />}
              
              {/* Dashboard renders if user exists (Guest or Real) AND not currently transitioning */}
              {hasSeenWelcome && selectedEnvironment && user && !showTransition && (
                  <MainDashboard 
                      user={user} 
                      onLogout={() => { playClickSound(); handleLogout(); }} 
                      onRequestLogin={handleRequestLogin}
                      environment={selectedEnvironment}
                  />
              )}
           </>
        )}
      </div>
    </ThemeProvider>
  );
}
