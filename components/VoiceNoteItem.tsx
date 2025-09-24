import React from 'react';
import { TranscriptionStatus, VoiceNote } from '../types';
import { TrashIcon, RetryIcon, Spinner } from './icons';

interface VoiceNoteItemProps {
  note: VoiceNote;
  onDelete: (id: string) => void;
  onRetry: (id: string) => void;
}

const StatusIndicator: React.FC<{ status: TranscriptionStatus }> = ({ status }) => {
  switch (status) {
    case TranscriptionStatus.TRANSCRIBING:
      return (
        <div className="flex items-center text-xs font-medium text-blue-400">
          <Spinner className="w-4 h-4 mr-2" />
          Transcribing...
        </div>
      );
    case TranscriptionStatus.COMPLETED:
      return (
        <div className="flex items-center text-xs font-medium text-green-400">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          Completed
        </div>
      );
    case TranscriptionStatus.ERROR:
      return (
        <div className="flex items-center text-xs font-medium text-red-400">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Error
        </div>
      );
    default:
      return null;
  }
};


export const VoiceNoteItem: React.FC<VoiceNoteItemProps> = ({ note, onDelete, onRetry }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700 space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-400">
          {note.createdAt.toLocaleString()}
        </div>
        <StatusIndicator status={note.status} />
      </div>

      <div className="flex items-center gap-4">
        <audio src={note.audioURL} controls className="flex-grow rounded-md" />
        <div className="flex items-center gap-2">
            {note.status === TranscriptionStatus.ERROR && (
              <button onClick={() => onRetry(note.id)} className="p-2 rounded-full text-gray-300 hover:bg-gray-700 hover:text-white transition-colors" title="Retry Transcription">
                <RetryIcon className="w-5 h-5" />
              </button>
            )}
            <button onClick={() => onDelete(note.id)} className="p-2 rounded-full text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors" title="Delete Note">
              <TrashIcon className="w-5 h-5" />
            </button>
        </div>
      </div>
      
      <div>
        {note.status === TranscriptionStatus.COMPLETED && note.transcription && (
          <div className="bg-gray-900/50 p-3 rounded-md">
            <p className="text-gray-200 whitespace-pre-wrap">{note.transcription}</p>
          </div>
        )}
        {note.status === TranscriptionStatus.ERROR && note.error && (
           <div className="bg-red-900/30 p-3 rounded-md">
            <p className="text-red-300 text-sm font-mono">{note.error}</p>
          </div>
        )}
      </div>
    </div>
  );
};
