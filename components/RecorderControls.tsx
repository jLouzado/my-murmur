import React from 'react';
import { RecordIcon, StopIcon } from './icons';

interface RecorderControlsProps {
  isRecording: boolean;
  recordingTime: number;
  onStart: () => void;
  onStop: () => void;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

export const RecorderControls: React.FC<RecorderControlsProps> = ({ isRecording, recordingTime, onStart, onStop }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-800/50 rounded-2xl shadow-lg border border-gray-700">
      <div className="text-5xl font-mono text-cyan-300 mb-4 tracking-wider">
        {formatTime(recordingTime)}
      </div>
      <button
        onClick={isRecording ? onStop : onStart}
        className={`relative flex items-center justify-center w-20 h-20 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-opacity-50 ${
          isRecording 
          ? 'bg-red-500 hover:bg-red-600 focus:ring-red-400' 
          : 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-400'
        }`}
        aria-label={isRecording ? 'Stop recording' : 'Start recording'}
      >
        <span className={`absolute inset-0 rounded-full ${isRecording ? 'animate-ping bg-red-400 opacity-75' : ''}`}></span>
        {isRecording ? (
          <StopIcon className="w-8 h-8 text-white" />
        ) : (
          <RecordIcon className="w-8 h-8 text-white" />
        )}
      </button>
      <p className="mt-4 text-sm text-gray-400">
        {isRecording ? 'Press to stop recording' : 'Press to start recording'}
      </p>
    </div>
  );
};
