import React, { useState, useEffect, useRef } from 'react';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  MonitorUp, 
  Hand, 
  MessageSquare, 
  Users, 
  Info, 
  MoreVertical, 
  Send, 
  Check, 
  Copy, 
  Subtitles, 
  ShieldCheck, 
  Sparkles, 
  Settings, 
  Smile,
  Circle,
  Clock,
  ArrowLeft,
  Volume2
} from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  role: string;
  isMuted: boolean;
  isVideoOn: boolean;
  isSpeaking: boolean;
  avatarColor: string;
  hasHandRaised?: boolean;
}

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe?: boolean;
}

export const TechMeetApp: React.FC = () => {
  const [isInCall, setIsInCall] = useState<boolean>(false);
  const [meetingCode] = useState('eng-sprint-sync-2026');
  
  // User media controls
  const [isMicOn, setIsMicOn] = useState<boolean>(true);
  const [isCameraOn, setIsCameraOn] = useState<boolean>(true);
  const [isScreenSharing, setIsScreenSharing] = useState<boolean>(false);
  const [hasHandRaised, setHasHandRaised] = useState<boolean>(false);
  const [isCaptionsOn, setIsCaptionsOn] = useState<boolean>(true);
  const [activeSidebar, setActiveSidebar] = useState<'chat' | 'people' | 'info' | null>(null);

  // Real webcam video ref
  const videoRef = useRef<HTMLVideoElement>(null);
  const [webcamAvailable, setWebcamAvailable] = useState<boolean>(false);

  // Chat messages
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'Priya Mehra (PM)',
      text: 'Welcome team! Today we are reviewing the Sprint 6 UAT results and Staging build v2.6.4.',
      time: '10:02 AM'
    },
    {
      id: 'msg-2',
      sender: 'Rohan Sharma (Architect)',
      text: 'GPS ingestion benchmarks look solid at 5,000 pings/sec. Zero dropped packets.',
      time: '10:04 AM'
    }
  ]);
  const [inputChat, setInputChat] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Live caption simulation
  const [captionText, setCaptionText] = useState('Rohan Sharma: "The Redis Streams buffering pipeline is successfully holding incoming telemetry under peak highway load."');

  // Participants
  const [participants, setParticipants] = useState<Participant[]>([
    {
      id: 'p-1',
      name: 'Rohan Sharma',
      role: 'Principal Cloud Architect',
      isMuted: false,
      isVideoOn: true,
      isSpeaking: true,
      avatarColor: 'bg-blue-600'
    },
    {
      id: 'p-2',
      name: 'Priya Mehra',
      role: 'Senior Technical PM',
      isMuted: false,
      isVideoOn: true,
      isSpeaking: false,
      avatarColor: 'bg-emerald-600'
    },
    {
      id: 'p-3',
      name: 'Vikram Singhania',
      role: 'Client VP Operations',
      isMuted: true,
      isVideoOn: true,
      isSpeaking: false,
      avatarColor: 'bg-amber-600'
    }
  ]);

  // Handle webcam stream
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isCameraOn) {
      navigator.mediaDevices?.getUserMedia({ video: true, audio: false })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
          setWebcamAvailable(true);
        })
        .catch(() => {
          setWebcamAvailable(false);
        });
    } else {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(t => t.stop());
      }
    };
  }, [isCameraOn, isInCall]);

  // Periodic captions change to feel authentic
  useEffect(() => {
    if (!isInCall || !isCaptionsOn) return;
    const lines = [
      'Rohan Sharma: "The Redis Streams buffering pipeline is successfully holding incoming telemetry under peak highway load."',
      'Priya Mehra: "Let\'s schedule the client driver manifest demo for tomorrow at 11 AM."',
      'Vikram Singhania: "Our Western UP freight fleet is ready to test with 24 live trucks."',
      'Rohan Sharma: "All E-Way Bill sandbox calls are returning within 180 milliseconds."'
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % lines.length;
      setCaptionText(lines[idx]);
    }, 6000);
    return () => clearInterval(interval);
  }, [isInCall, isCaptionsOn]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputChat.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'You',
      text: inputChat.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setChatMessages(prev => [...prev, newMsg]);
    setInputChat('');
  };

  const handleCopyMeetingInfo = () => {
    navigator.clipboard.writeText(`https://meet.techsakha.com/${meetingCode}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // ===================== STATE 1: LOBBY / GREEN ROOM =====================
  if (!isInCall) {
    return (
      <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-2xl shadow-xl overflow-hidden border border-slate-800 font-sans">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white shadow-xs">
              <Video className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white font-display">
              TechMeet
            </span>
            <span className="text-slate-500 text-xs font-mono">/</span>
            <span className="text-xs text-slate-400 font-medium">Enterprise HD Video Relay</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Encrypted Room: {meetingCode}</span>
          </div>
        </div>

        {/* Green Room Main */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-12 flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Camera Preview Box */}
          <div className="w-full max-w-lg aspect-video rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center shadow-2xl">
            {isCameraOn && webcamAvailable ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover transform -scale-x-100"
              />
            ) : isCameraOn ? (
              /* Simulated high-quality video feed if local webcam is denied */
              <div className="flex flex-col items-center justify-center space-y-3">
                <div className="w-20 h-20 rounded-full bg-blue-600/30 border-2 border-blue-500 flex items-center justify-center text-blue-400 font-bold text-2xl animate-pulse">
                  You
                </div>
                <div className="text-xs text-slate-400 font-medium">HD Video Active (Virtual Camera)</div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold text-2xl">
                  You
                </div>
                <div className="text-xs text-slate-500">Camera is off</div>
              </div>
            )}

            {/* Bottom floating mic & video toggles */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-3 rounded-full border transition-all cursor-pointer ${
                  isMicOn 
                    ? 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-white' 
                    : 'bg-rose-600 hover:bg-rose-500 border-rose-500 text-white'
                }`}
                title={isMicOn ? 'Turn off microphone' : 'Turn on microphone'}
              >
                {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsCameraOn(!isCameraOn)}
                className={`p-3 rounded-full border transition-all cursor-pointer ${
                  isCameraOn 
                    ? 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-white' 
                    : 'bg-rose-600 hover:bg-rose-500 border-rose-500 text-white'
                }`}
                title={isCameraOn ? 'Turn off camera' : 'Turn on camera'}
              >
                {isCameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Join Controls & Room Info */}
          <div className="w-full max-w-md space-y-6 text-center lg:text-left">
            <div>
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Ready to Join?
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
                Apex Sprint 6 Review &amp; Architecture Sync
              </h2>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                3 participants are already in this call (Rohan Sharma, Priya Mehra, Vikram Singhania).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div className="text-slate-400 flex items-center justify-between">
                <span>Meeting link:</span>
                <button
                  onClick={handleCopyMeetingInfo}
                  className="text-blue-400 hover:underline flex items-center gap-1 cursor-pointer font-mono"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : `meet.techsakha.com/${meetingCode}`}</span>
                </button>
              </div>
              <div className="text-[11px] text-slate-500">
                Dial-in (India): +91 75997 00022 · PIN: 482 109#
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => setIsInCall(true)}
                className="w-full sm:w-auto flex-1 px-8 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-full transition-colors shadow-lg shadow-blue-600/30 cursor-pointer"
              >
                Join Now
              </button>

              <button
                onClick={() => {
                  setIsScreenSharing(true);
                  setIsInCall(true);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-full border border-slate-700 transition-colors cursor-pointer"
              >
                <MonitorUp className="w-4 h-4" />
                <span>Present</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================== STATE 2: ACTIVE GOOGLE MEET CALL =====================
  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 rounded-2xl shadow-xl overflow-hidden border border-slate-800 font-sans relative">
      {/* Top Header Bar */}
      <div className="px-6 py-3 border-b border-slate-800/80 bg-slate-950 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="text-xs font-semibold text-white truncate max-w-xs sm:max-w-md">
            Apex Sprint 6 Review &amp; Architecture Sync
          </div>
          <span className="text-slate-600">·</span>
          <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">{meetingCode}</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">End-to-End Encrypted</span>
          </div>

          <div className="flex items-center gap-1 font-mono">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>

      {/* Main Call View Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Video Grid Canvas */}
        <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto">
          {/* Active Screen Sharing Presentation OR 2x2 Grid */}
          {isScreenSharing ? (
            <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col relative shadow-xl">
              <div className="bg-slate-950/80 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <MonitorUp className="w-4 h-4 text-blue-400" />
                  <span className="font-semibold">You are presenting to everyone</span>
                </div>
                <button
                  onClick={() => setIsScreenSharing(false)}
                  className="text-xs text-blue-400 hover:underline cursor-pointer"
                >
                  Stop presenting
                </button>
              </div>

              {/* Simulated Presentation Dashboard View */}
              <div className="flex-1 p-6 bg-slate-900/60 overflow-y-auto flex flex-col justify-center items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <MonitorUp className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Apex Global Logistics Staging Cluster v2.6.4 (Live Architecture Presentation)
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-lg">
                    Real-time WebSocket telemetry ingestion throughput benchmark: 5,000 pings/sec with 0% dropped packets.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 w-full max-w-md pt-2">
                  <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-left">
                    <div className="text-[10px] text-slate-400 uppercase">Uptime</div>
                    <div className="text-sm font-bold text-emerald-400">99.98%</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-left">
                    <div className="text-[10px] text-slate-400 uppercase">Latency</div>
                    <div className="text-sm font-bold text-blue-400">82ms</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-left">
                    <div className="text-[10px] text-slate-400 uppercase">Vehicles</div>
                    <div className="text-sm font-bold text-white">400 Active</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* 2x2 Participant Video Tiles */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 h-full max-h-[700px]">
              {/* Tile 1: You */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center shadow-lg group">
                {isCameraOn && webcamAvailable ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover transform -scale-x-100"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                    You
                  </div>
                )}
                {/* Name tag */}
                <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs text-white flex items-center gap-1.5">
                  <span>You</span>
                  {!isMicOn && <MicOff className="w-3 h-3 text-rose-500" />}
                  {hasHandRaised && <span title="Hand raised">✋</span>}
                </div>
              </div>

              {/* Tile 2: Rohan Sharma (Lead Architect) */}
              <div className="relative rounded-2xl bg-slate-900 border-2 border-blue-500/80 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold ring-4 ring-blue-500/30 animate-pulse">
                  RS
                </div>
                {/* Active speaker wave indicator */}
                <div className="absolute top-3 right-3 bg-blue-600/80 px-2 py-0.5 rounded-full text-[10px] text-white flex items-center gap-1">
                  <Volume2 className="w-3 h-3" />
                  <span>Speaking</span>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs text-white flex items-center gap-1.5">
                  <span>Rohan Sharma (Lead Architect)</span>
                </div>
              </div>

              {/* Tile 3: Priya Mehra (Senior PM) */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="w-20 h-20 rounded-full bg-emerald-600 flex items-center justify-center text-white text-2xl font-bold">
                  PM
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs text-white flex items-center gap-1.5">
                  <span>Priya Mehra (Senior PM)</span>
                </div>
              </div>

              {/* Tile 4: Vikram Singhania (Client VP) */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center shadow-lg">
                <div className="w-20 h-20 rounded-full bg-amber-600 flex items-center justify-center text-white text-2xl font-bold">
                  VS
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs text-white flex items-center gap-1.5">
                  <span>Vikram Singhania (Apex Freight)</span>
                  <MicOff className="w-3 h-3 text-slate-400" />
                </div>
              </div>
            </div>
          )}

          {/* Real-Time Live Captions Banner */}
          {isCaptionsOn && (
            <div className="mt-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-center text-xs text-slate-200 animate-in fade-in">
              <span className="font-semibold text-emerald-400 mr-2">CC</span>
              <span className="italic">{captionText}</span>
            </div>
          )}
        </div>

        {/* Collapsible Sidebar (Chat / People / Info) */}
        {activeSidebar && (
          <div className="w-80 sm:w-96 border-l border-slate-800 bg-slate-900 flex flex-col shrink-0 animate-in slide-in-from-right duration-150">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between text-xs font-bold text-white">
              <span className="uppercase tracking-wider">
                {activeSidebar === 'chat' && 'In-Call Messages'}
                {activeSidebar === 'people' && 'Meeting Participants'}
                {activeSidebar === 'info' && 'Meeting Information'}
              </span>
              <button
                onClick={() => setActiveSidebar(null)}
                className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeSidebar === 'chat' && (
                <div className="flex flex-col h-full justify-between">
                  <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                    <div className="p-2.5 rounded-lg bg-blue-950/30 border border-blue-800/40 text-[11px] text-blue-300">
                      Messages can be seen only by people in the call and are deleted when the call ends.
                    </div>
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="space-y-0.5 text-xs">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className={`font-semibold ${msg.isMe ? 'text-blue-400' : 'text-slate-300'}`}>{msg.sender}</span>
                          <span>{msg.time}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-800 text-slate-200 leading-relaxed">
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleSendMessage} className="pt-3 border-t border-slate-800 flex gap-2">
                    <input
                      type="text"
                      value={inputChat}
                      onChange={(e) => setInputChat(e.target.value)}
                      placeholder="Send a message to everyone"
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {activeSidebar === 'people' && (
                <div className="space-y-2">
                  <div className="text-[11px] text-slate-400 mb-2">In Call ({participants.length + 1})</div>
                  {/* You */}
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/60 border border-slate-800 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                        You
                      </div>
                      <div>
                        <div className="font-semibold text-white">You (Meeting Host)</div>
                        <div className="text-[10px] text-slate-400">Local Device</div>
                      </div>
                    </div>
                    {isMicOn ? <Mic className="w-4 h-4 text-emerald-400" /> : <MicOff className="w-4 h-4 text-rose-500" />}
                  </div>

                  {participants.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/60 border border-slate-800 text-xs">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-full ${p.avatarColor} flex items-center justify-center text-white font-bold text-xs`}>
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{p.name}</div>
                          <div className="text-[10px] text-slate-400">{p.role}</div>
                        </div>
                      </div>
                      {p.isMuted ? <MicOff className="w-4 h-4 text-slate-500" /> : <Mic className="w-4 h-4 text-emerald-400" />}
                    </div>
                  ))}
                </div>
              )}

              {activeSidebar === 'info' && (
                <div className="space-y-4 text-xs">
                  <div>
                    <div className="text-[11px] text-slate-400 uppercase font-semibold">Joining Info</div>
                    <div className="mt-1 p-3 rounded-xl bg-slate-800 border border-slate-700 font-mono text-[11px] text-slate-200 break-all">
                      https://meet.techsakha.com/{meetingCode}
                    </div>
                  </div>

                  <button
                    onClick={handleCopyMeetingInfo}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? 'Joining Info Copied' : 'Copy Joining Info'}</span>
                  </button>

                  <div className="text-[11px] text-slate-400 space-y-1 pt-2 border-t border-slate-800">
                    <div>Dial-in PIN: <strong>482 109#</strong></div>
                    <div>Relay Server: Mumbai / Delhi AWS Cluster</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Classic Google Meet Bottom Floating Control Bar */}
      <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between gap-4 shrink-0">
        {/* Left: Meeting code / title */}
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
          <span className="font-semibold text-white font-mono">{meetingCode}</span>
        </div>

        {/* Center: Essential Call Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 mx-auto">
          {/* Mic */}
          <button
            onClick={() => setIsMicOn(!isMicOn)}
            className={`p-3.5 rounded-full border transition-all cursor-pointer ${
              isMicOn 
                ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white' 
                : 'bg-rose-600 hover:bg-rose-500 border-rose-500 text-white'
            }`}
            title={isMicOn ? 'Turn off microphone' : 'Turn on microphone'}
          >
            {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          {/* Camera */}
          <button
            onClick={() => setIsCameraOn(!isCameraOn)}
            className={`p-3.5 rounded-full border transition-all cursor-pointer ${
              isCameraOn 
                ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white' 
                : 'bg-rose-600 hover:bg-rose-500 border-rose-500 text-white'
            }`}
            title={isCameraOn ? 'Turn off camera' : 'Turn on camera'}
          >
            {isCameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </button>

          {/* Captions */}
          <button
            onClick={() => setIsCaptionsOn(!isCaptionsOn)}
            className={`p-3.5 rounded-full border transition-all cursor-pointer hidden sm:block ${
              isCaptionsOn 
                ? 'bg-blue-600 border-blue-500 text-white' 
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
            title="Turn on/off captions"
          >
            <Subtitles className="w-4 h-4" />
          </button>

          {/* Raise Hand */}
          <button
            onClick={() => setHasHandRaised(!hasHandRaised)}
            className={`p-3.5 rounded-full border transition-all cursor-pointer ${
              hasHandRaised 
                ? 'bg-amber-600 border-amber-500 text-white' 
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
            title="Raise / lower hand"
          >
            <Hand className="w-4 h-4" />
          </button>

          {/* Screen Share */}
          <button
            onClick={() => setIsScreenSharing(!isScreenSharing)}
            className={`p-3.5 rounded-full border transition-all cursor-pointer ${
              isScreenSharing 
                ? 'bg-blue-600 border-blue-500 text-white' 
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
            title="Present your screen"
          >
            <MonitorUp className="w-4 h-4" />
          </button>

          {/* Red Leave Call Button */}
          <button
            onClick={() => setIsInCall(false)}
            className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1.5 transition-colors shadow-lg cursor-pointer"
            title="Leave Call"
          >
            <PhoneOff className="w-4 h-4" />
            <span className="text-xs font-semibold hidden sm:inline">Leave Call</span>
          </button>
        </div>

        {/* Right: Sidebar Toggles (Info, People, Chat) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveSidebar(activeSidebar === 'info' ? null : 'info')}
            className={`p-2.5 rounded-full transition-colors cursor-pointer ${
              activeSidebar === 'info' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            title="Meeting details"
          >
            <Info className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveSidebar(activeSidebar === 'people' ? null : 'people')}
            className={`p-2.5 rounded-full transition-colors cursor-pointer ${
              activeSidebar === 'people' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            title="People (4)"
          >
            <Users className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveSidebar(activeSidebar === 'chat' ? null : 'chat')}
            className={`p-2.5 rounded-full transition-colors cursor-pointer relative ${
              activeSidebar === 'chat' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
            title="In-call messages"
          >
            <MessageSquare className="w-4 h-4" />
            {chatMessages.length > 0 && activeSidebar !== 'chat' && (
              <span className="w-2 h-2 rounded-full bg-blue-500 absolute top-1.5 right-1.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
