import React, { useState, useCallback } from 'react';
import { VoiceNote, TranscriptionStatus } from './types';
import { useAudioRecorder } from './hooks/useAudioRecorder';
import { transcribeAudio } from './services/geminiService';
import { RecorderControls } from './components/RecorderControls';
import { VoiceNoteList } from './components/VoiceNoteList';

const App: React.FC = () => {
  const [voiceNotes, setVoiceNotes] = useState<VoiceNote[]>([]);
  const { isRecording, recordingTime, startRecording, stopRecording } = useAudioRecorder();

  const handleTranscribe = useCallback(async (noteId: string, blob: Blob) => {
    try {
      const transcription = await transcribeAudio(blob);
      setVoiceNotes(prevNotes => 
        prevNotes.map(n => 
          n.id === noteId 
          ? { ...n, status: TranscriptionStatus.COMPLETED, transcription } 
          : n
        )
      );
    } catch (error) {
      console.error("Transcription failed for note:", noteId, error);
      setVoiceNotes(prevNotes => 
        prevNotes.map(n => 
          n.id === noteId 
          ? { ...n, status: TranscriptionStatus.ERROR, error: String(error) } 
          : n
        )
      );
    }
  }, []);

  const handleStopRecording = async () => {
    const audioBlob = await stopRecording();
    if (audioBlob.size === 0) {
      console.log("Empty recording detected, not saving.");
      return;
    }
    const newNote: VoiceNote = {
      id: Date.now().toString(),
      audioBlob,
      audioURL: URL.createObjectURL(audioBlob),
      status: TranscriptionStatus.TRANSCRIBING,
      transcription: null,
      createdAt: new Date(),
      error: null,
    };

    setVoiceNotes(prevNotes => [newNote, ...prevNotes]);
    await handleTranscribe(newNote.id, newNote.audioBlob);
  };

  const handleDeleteNote = (id: string) => {
    setVoiceNotes(prevNotes => {
      const noteToDelete = prevNotes.find(n => n.id === id);
      if (noteToDelete) {
        URL.revokeObjectURL(noteToDelete.audioURL); // Clean up memory
      }
      return prevNotes.filter(n => n.id !== id);
    });
  };

  const handleRetryTranscription = (id: string) => {
    const noteToRetry = voiceNotes.find(n => n.id === id);
    if (noteToRetry && noteToRetry.status === TranscriptionStatus.ERROR) {
      setVoiceNotes(prevNotes =>
        prevNotes.map(n =>
          n.id === id ? { ...n, status: TranscriptionStatus.TRANSCRIBING, error: null } : n
        )
      );
      handleTranscribe(id, noteToRetry.audioBlob);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <main className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
        <header className="text-center my-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Reliable Voice Transcriber
          </h1>
          <p className="mt-3 text-lg text-gray-400">
            Record, transcribe, and never lose a note.
          </p>
        </header>

        <section className="mb-8">
          <RecorderControls 
            isRecording={isRecording}
            recordingTime={recordingTime}
            onStart={startRecording}
            onStop={handleStopRecording}
          />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">My Recordings</h2>
          <VoiceNoteList 
            notes={voiceNotes}
            onDelete={handleDeleteNote}
            onRetry={handleRetryTranscription}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
