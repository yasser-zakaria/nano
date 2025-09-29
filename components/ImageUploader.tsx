
import React, { useRef } from 'react';
import UploadIcon from './icons/UploadIcon';
import type { OriginalImage } from '../types';

interface ImageUploaderProps {
  onImageUpload: (image: OriginalImage) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        onImageUpload({ file, base64: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="w-full max-w-lg mx-auto bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500 transition-colors group"
      onClick={handleClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <div className="flex flex-col items-center">
        <UploadIcon />
        <p className="mt-4 text-lg text-gray-300">
          اسحب و أفلت صورة هنا، أو <span className="font-bold text-indigo-400">انقر للاختيار</span>
        </p>
        <p className="text-sm text-gray-500 mt-1">
          يدعم PNG, JPG, WEBP
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;
