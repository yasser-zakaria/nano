
export type ProcessStatus = 'idle' | 'pending' | 'completed' | 'error';

export interface EditedImageResult {
  id: number;
  prompt: string;
  imageUrl: string | null;
  status: ProcessStatus;
}

export interface OriginalImage {
    file: File;
    base64: string;
}
