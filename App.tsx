
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { generateSpeech } from './services/geminiService';
import { decodeAudioData } from './utils/audioUtils';
import Header from './components/Header';
import Controls from './components/Controls';
import Loader from './components/Loader';
import Footer from './components/Footer';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [text, setText] = useState<string>('Welcome to the AI Screen Reader. Paste your text here, and I will read it aloud for you with a high-quality, natural-sounding voice. Experience the future of text-to-speech technology, powered by Google Gemini.');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Settings State
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [voice, setVoice] = useState<string>('Kore');
  const [rate, setRate] = useState<number>(1.0);
  const [pitch, setPitch] = useState<number>(0);

  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const playbackStartTimeRef = useRef<number>(0);
  const pausedAtRef = useRef<number>(0);

  // Load settings from localStorage on initial render
  useEffect(() => {
    try {
        const savedVoice = localStorage.getItem('tts-voice');
        const savedRate = localStorage.getItem('tts-rate');
        const savedPitch = localStorage.getItem('tts-pitch');

        if (savedVoice) setVoice(savedVoice);
        if (savedRate) setRate(parseFloat(savedRate));
        if (savedPitch) setPitch(parseFloat(savedPitch));
    } catch (e) {
        console.error("Could not load settings from localStorage:", e);
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => { try { localStorage.setItem('tts-voice', voice); } catch(e) { console.error(e); } }, [voice]);
  useEffect(() => { try { localStorage.setItem('tts-rate', String(rate)); } catch(e) { console.error(e); } }, [rate]);
  useEffect(() => { try { localStorage.setItem('tts-pitch', String(pitch)); } catch(e) { console.error(e); } }, [pitch]);

  useEffect(() => {
    if (!audioContextRef.current) {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            audioContextRef.current = new AudioContext({ sampleRate: 24000 });
        } catch (e) {
            setError('Web Audio API is not supported in this browser.');
            console.error(e);
        }
    }
    
    return () => {
        audioContextRef.current?.close();
    };
  }, []);
  
  // Apply rate and pitch changes in real-time during playback
  useEffect(() => {
    if (isPlaying && audioSourceRef.current) {
      audioSourceRef.current.playbackRate.value = rate;
      audioSourceRef.current.detune.value = pitch;
    }
  }, [rate, pitch, isPlaying]);

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  const playAudio = useCallback((buffer: AudioBuffer, offset: number = 0) => {
    if (!audioContextRef.current || !buffer) return;

    if (audioSourceRef.current) {
        audioSourceRef.current.stop();
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);
    
    // Apply current rate and pitch settings on play
    source.playbackRate.value = rate;
    source.detune.value = pitch;
    
    source.onended = () => {
        if (audioContextRef.current && audioContextRef.current.currentTime - playbackStartTimeRef.current >= buffer.duration - 0.1) {
             setIsPlaying(false);
             pausedAtRef.current = 0;
        }
    };

    source.start(0, offset);
    playbackStartTimeRef.current = audioContextRef.current.currentTime - offset;
    audioSourceRef.current = source;
    setIsPlaying(true);
  }, [rate, pitch]);

  const handleReadAloud = async () => {
    if (isLoading || !text.trim()) return;

    if (audioContextRef.current?.state === 'suspended') {
        await audioContextRef.current.resume();
    }

    setIsLoading(true);
    setError(null);
    if(isPlaying) {
      handleStop();
    }

    try {
      const base64Audio = await generateSpeech(text, voice);
      if (!audioContextRef.current) {
        throw new Error('AudioContext not initialized');
      }
      const audioBuffer = await decodeAudioData(base64Audio, audioContextRef.current);
      audioBufferRef.current = audioBuffer;
      pausedAtRef.current = 0;
      playAudio(audioBuffer);
    } catch (err) {
      console.error('Error generating or playing speech:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate audio. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = useCallback(() => {
    if (!audioContextRef.current || !audioBufferRef.current) return;

    if (isPlaying) {
        audioContextRef.current.suspend();
        pausedAtRef.current = audioContextRef.current.currentTime - playbackStartTimeRef.current;
        setIsPlaying(false);
    } else {
        audioContextRef.current.resume();
        if (pausedAtRef.current > 0) {
           playAudio(audioBufferRef.current, pausedAtRef.current);
        }
    }
  }, [isPlaying, playAudio]);

  const handleStop = useCallback(() => {
    if (audioSourceRef.current) {
      audioSourceRef.current.stop();
      audioSourceRef.current.disconnect();
      audioSourceRef.current = null;
    }
    pausedAtRef.current = 0;
    setIsPlaying(false);
  }, []);

  return (
    <div className="min-h-screen bg-base-100 text-gray-200 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto flex flex-col flex-grow">
        <Header />
        <main className="flex-grow flex flex-col bg-base-200 rounded-2xl shadow-2xl overflow-hidden p-6 md:p-8 mt-8">
          <div className="relative flex-grow">
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="Paste your text here..."
              className="w-full h-full min-h-[300px] md:min-h-[400px] bg-transparent text-gray-200 placeholder-gray-500 border-2 border-base-300 rounded-xl p-4 text-lg resize-none focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all duration-300"
              disabled={isLoading}
            />
          </div>
          {error && <div className="mt-4 p-3 bg-red-800/50 text-red-300 border border-red-700 rounded-lg text-center">{error}</div>}
        </main>

        {showSettings && (
            <Settings
                voice={voice}
                onVoiceChange={setVoice}
                rate={rate}
                onRateChange={setRate}
                pitch={pitch}
                onPitchChange={setPitch}
            />
        )}
        
        <div className="sticky bottom-0 w-full bg-base-100/80 backdrop-blur-sm py-4 mt-2">
            <div className="w-full max-w-4xl mx-auto flex justify-center">
                 {isLoading ? (
                    <Loader />
                ) : (
                    <Controls
                        onReadAloud={handleReadAloud}
                        onPlayPause={handlePlayPause}
                        onStop={handleStop}
                        isPlaying={isPlaying}
                        isReady={!!audioBufferRef.current}
                        isDisabled={!text.trim()}
                        onToggleSettings={() => setShowSettings(s => !s)}
                        isSettingsOpen={showSettings}
                    />
                )}
            </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default App;
