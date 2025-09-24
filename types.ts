export enum TranscriptionStatus {
  IDLE = 'IDLE',
  RECORDING = 'RECORDING',
  TRANSCRIBING = 'TRANSCRIBING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface VoiceNote {
  id: string;
  audioURL: string;
  audioBlob: Blob;
  transcription: string | null;
  status: TranscriptionStatus;
  createdAt: Date;
  error: string | null;
}
