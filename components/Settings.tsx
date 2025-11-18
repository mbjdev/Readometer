
import React from 'react';

// Define the shape of a voice option
interface Voice {
  id: string;
  name: string;
}

// List of available female voices for the dropdown
const voices: Voice[] = [
  { id: 'Kore', name: 'Kore (Professional)' },
  { id: 'Puck', name: 'Puck (Youthful)' },
  { id: 'Charon', name: 'Charon (Mature)' },
  { id: 'Aria', name: 'Aria (Melodic)' },
  { id: 'Seraphina', name: 'Seraphina (Elegant)' },
];

interface SettingsProps {
  voice: string;
  onVoiceChange: (voice: string) => void;
  rate: number;
  onRateChange: (rate: number) => void;
  pitch: number;
  onPitchChange: (pitch: number) => void;
}

const Settings: React.FC<SettingsProps> = ({
  voice,
  onVoiceChange,
  rate,
  onRateChange,
  pitch,
  onPitchChange,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-base-200/50 p-6 rounded-2xl my-4 backdrop-blur-sm">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Voice Selection */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="voice-select" className="font-semibold text-gray-300">Voice</label>
          <select
            id="voice-select"
            value={voice}
            onChange={(e) => onVoiceChange(e.target.value)}
            className="bg-base-300 border border-base-100 text-gray-200 rounded-lg p-2 focus:ring-brand-primary focus:border-brand-primary focus:outline-none"
          >
            {voices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        {/* Rate Control */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="rate-slider" className="font-semibold text-gray-300">
            Speed: <span className="font-bold text-brand-light">{rate.toFixed(1)}x</span>
          </label>
          <input
            id="rate-slider"
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => onRateChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>

        {/* Pitch Control */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="pitch-slider" className="font-semibold text-gray-300">
            Pitch: <span className="font-bold text-brand-light">{pitch >= 0 ? '+' : ''}{pitch}</span>
          </label>
          <input
            id="pitch-slider"
            type="range"
            min="-1200"
            max="1200"
            step="100"
            value={pitch}
            onChange={(e) => onPitchChange(parseFloat(e.target.value))}
            className="w-full h-2 bg-base-300 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>
      </div>
    </div>
  );
};

export default Settings;
