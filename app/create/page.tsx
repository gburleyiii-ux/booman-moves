"use client";

import { useState, useRef, useEffect } from "react";
import { Video, Music, Play, Square, Download, Share2, Sparkles, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function CreatePage() {
  const [step, setStep] = useState<'track' | 'record' | 'preview'>('track');
  const [selectedTrack, setSelectedTrack] = useState<any>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Mock tracks (will connect to 130 MODE API later)
  const tracks = [
    { id: 1, title: "Baltimore Bounce", artist: "DJ BOOMAN", bpm: 130, genre: "Club", duration: "2:45", cover: "🔥" },
    { id: 2, title: "Club Pressure", artist: "DJ BOOMAN", bpm: 128, genre: "Club", duration: "3:12", cover: "💎" },
    { id: 3, title: "Move Ya Body", artist: "DJ BOOMAN", bpm: 125, genre: "Hip-Hop", duration: "2:58", cover: "⚡" },
    { id: 4, title: "Bass Knock", artist: "DJ BOOMAN", bpm: 132, genre: "Club", duration: "3:05", cover: "🚀" },
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 1080, height: 1920 }, 
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      alert('Camera access denied. Please enable camera permissions.');
    }
  };

  const startRecording = () => {
    // Countdown before recording
    setCountdown(3);
    const countInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countInterval);
          actuallyStartRecording();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const actuallyStartRecording = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    if (!stream) return;

    const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
    mediaRecorderRef.current = mediaRecorder;
    chunksRef.current = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedVideo(url);
      setStep('preview');
    };

    mediaRecorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    
    // Stop camera
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
  };

  useEffect(() => {
    if (step === 'record' && !videoRef.current?.srcObject) {
      startCamera();
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-pink-400 transition-colors">
            <ChevronLeft className="w-6 h-6" />
            <span className="font-bold">Back</span>
          </Link>
          <h1 className="text-2xl font-black text-white">Create Your Move</h1>
          <div className="w-20" /> {/* Spacer */}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <Step number={1} label="Pick Track" active={step === 'track'} complete={step !== 'track'} />
          <div className="w-12 h-1 bg-white/20" />
          <Step number={2} label="Record" active={step === 'record'} complete={step === 'preview'} />
          <div className="w-12 h-1 bg-white/20" />
          <Step number={3} label="Share" active={step === 'preview'} complete={false} />
        </div>

        {/* Track Selection */}
        {step === 'track' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white mb-6">Pick Your Track</h2>
            <div className="grid gap-4">
              {tracks.map(track => (
                <button
                  key={track.id}
                  onClick={() => {
                    setSelectedTrack(track);
                    setStep('record');
                  }}
                  className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all text-left ${
                    selectedTrack?.id === track.id ? 'ring-2 ring-pink-500' : ''
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className="text-6xl">{track.cover}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">{track.title}</h3>
                      <p className="text-purple-300">{track.artist}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-purple-400">
                        <span>{track.bpm} BPM</span>
                        <span>•</span>
                        <span>{track.genre}</span>
                        <span>•</span>
                        <span>{track.duration}</span>
                      </div>
                    </div>
                    <Play className="w-12 h-12 text-pink-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Recording */}
        {step === 'record' && (
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedTrack?.title}</h3>
                  <p className="text-purple-300 text-sm">{selectedTrack?.artist}</p>
                </div>
                <Music className="w-8 h-8 text-pink-500" />
              </div>
            </div>

            {/* Camera Preview */}
            <div className="relative bg-black rounded-2xl overflow-hidden aspect-[9/16] max-h-[70vh] mx-auto">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Countdown Overlay */}
              {countdown > 0 && (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <div className="text-9xl font-black text-white animate-pulse">
                    {countdown}
                  </div>
                </div>
              )}

              {/* Recording Indicator */}
              {isRecording && (
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 px-4 py-2 rounded-full">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                  <span className="text-white font-bold text-sm">REC</span>
                </div>
              )}

              {/* AI Beat Detector (Visual) */}
              {isRecording && (
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-pink-400" />
                      <span className="text-white text-sm font-bold">AI Beat Detection</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-sm animate-pulse"
                          style={{
                            height: `${Math.random() * 40 + 20}px`,
                            animationDelay: `${i * 50}ms`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-4">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-pink-500/50 flex items-center gap-3"
                >
                  <Video className="w-6 h-6" />
                  Start Recording
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="bg-red-500 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-red-500/50 flex items-center gap-3"
                >
                  <Square className="w-6 h-6" />
                  Stop Recording
                </button>
              )}
            </div>
          </div>
        )}

        {/* Preview */}
        {step === 'preview' && recordedVideo && (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white mb-6">Your Move is 🔥</h2>
            
            {/* Video Preview */}
            <div className="relative bg-black rounded-2xl overflow-hidden aspect-[9/16] max-h-[70vh] mx-auto">
              <video
                src={recordedVideo}
                controls
                className="w-full h-full object-cover"
              />
              
              {/* Watermark */}
              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
                <p className="text-white font-bold text-sm">@BOOMANMOVES</p>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors border border-white/20 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download
              </button>
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-black hover:scale-105 transition-transform shadow-2xl shadow-pink-500/50 flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                Share to Socials
              </button>
            </div>

            <button
              onClick={() => {
                setStep('track');
                setRecordedVideo(null);
                setSelectedTrack(null);
              }}
              className="w-full bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
            >
              Create Another Move
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Step({ number, label, active, complete }: { number: number; label: string; active: boolean; complete: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
        complete ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' :
        active ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110' :
        'bg-white/10 text-white/50'
      }`}>
        {number}
      </div>
      <span className={`text-sm font-bold ${active ? 'text-white' : 'text-white/50'}`}>
        {label}
      </span>
    </div>
  );
}
