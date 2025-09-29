import React from 'react';
import DownloadIcon from './icons/DownloadIcon';
import CloseIcon from './icons/CloseIcon';

interface ImageViewerProps {
  imageUrl: string;
  onClose: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ imageUrl, onClose }) => {
  // Prevent modal from closing when clicking on the content itself
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const getFileName = () => {
    // A simple way to generate a somewhat unique filename.
    const timestamp = new Date().getTime();
    return `edited-image-${timestamp}.png`;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-6 max-w-3xl w-full max-h-[90vh] flex flex-col gap-4"
        onClick={handleContentClick}
      >
        <div className="relative flex-grow min-h-0">
          <img
            src={imageUrl}
            alt="Enlarged view"
            className="w-full h-full object-contain rounded-lg"
          />
        </div>
        <div className="flex-shrink-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={imageUrl}
            download={getFileName()}
            className="w-full sm:w-auto flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg text-lg"
          >
            <DownloadIcon />
            <span>تنزيل الصورة</span>
          </a>
          <button
            onClick={onClose}
            className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg text-lg flex items-center justify-center"
            aria-label="Close image viewer"
          >
            <CloseIcon />
            <span className="ml-2">إغلاق</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageViewer;
