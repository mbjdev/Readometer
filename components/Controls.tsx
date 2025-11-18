
import React from 'react';

interface ControlsProps {
  onReadAloud: () => void;
  onPlayPause: () => void;
  onStop: () => void;
  isPlaying: boolean;
  isReady: boolean;
  isDisabled: boolean;
  onToggleSettings: () => void;
  isSettingsOpen: boolean;
}

const PlayIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const StopIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 6h12v12H6z" />
  </svg>
);

const SpeakerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" >
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
    </svg>
);

const SettingsIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
    </svg>
);


const Controls: React.FC<ControlsProps> = ({ onReadAloud, onPlayPause, onStop, isPlaying, isReady, isDisabled, onToggleSettings, isSettingsOpen }) => {
  return (
    <div className="flex items-center space-x-4">
      {!isReady ? (
        <button
          onClick={onReadAloud}
          disabled={isDisabled}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-lg rounded-full shadow-lg hover:scale-105 transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          <SpeakerIcon className="w-6 h-6" />
          <span>Read Aloud</span>
        </button>
      ) : (
        <>
          <button
            onClick={onPlayPause}
            className="flex items-center justify-center p-4 bg-base-200 text-brand-light rounded-full shadow-md hover:bg-base-300 hover:text-white transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-light"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
          </button>
          <button
            onClick={onStop}
            className="flex items-center justify-center p-4 bg-base-200 text-brand-light rounded-full shadow-md hover:bg-base-300 hover:text-white transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-light"
            aria-label="Stop"
          >
            <StopIcon className="w-8 h-8" />
          </button>
           <button
            onClick={onReadAloud}
            disabled={isDisabled}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-base-200 text-brand-light font-semibold rounded-full shadow-md hover:bg-base-300 hover:text-white transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <SpeakerIcon className="w-5 h-5" />
                <span>Read New Text</span>
            </button>
        </>
      )}
      <button
        onClick={onToggleSettings}
        className={`flex items-center justify-center p-4 rounded-full shadow-md transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-light ${isSettingsOpen ? 'bg-brand-primary text-white' : 'bg-base-200 text-brand-light hover:bg-base-300 hover:text-white'}`}
        aria-label="Toggle Settings"
      >
        <SettingsIcon className="w-8 h-8" />
      </button>
    </div>
  );
};

export default Controls;
