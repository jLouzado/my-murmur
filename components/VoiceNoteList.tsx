import React from 'react';
import { VoiceNote } from '../types';
import { VoiceNoteItem } from './VoiceNoteItem';

interface VoiceNoteListProps {
  notes: VoiceNote[];
  onDelete: (id: string) => void;
  onRetry: (id: string) => void;
}

export const VoiceNoteList: React.FC<VoiceNoteListProps> = ({ notes, onDelete, onRetry }) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed border-gray-700 rounded-lg">
        <h3 className="text-lg font-medium text-gray-400">No recordings yet</h3>
        <p className="mt-1 text-sm text-gray-500">Press the record button to start.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {notes.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).map(note => (
        <VoiceNoteItem key={note.id} note={note} onDelete={onDelete} onRetry={onRetry} />
      ))}
    </div>
  );
};
