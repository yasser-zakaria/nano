import React from 'react';
import type { EditedImageResult } from '../types';
import Spinner from './Spinner';

interface ResultCardProps {
  result: EditedImageResult;
  onImageClick: (imageUrl: string) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onImageClick }) => {
  const isClickable = result.status === 'completed' && result.imageUrl;

  const handleClick = () => {
    if (isClickable) {
      onImageClick(result.imageUrl!);
    }
  };

  return (
    <div 
      className={`bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ${isClickable ? 'cursor-pointer' : ''}`}
      onClick={handleClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : -1}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
      aria-label={`View result for: ${result.prompt}`}
    >
      <div className="aspect-w-1 aspect-h-1 w-full bg-gray-900 flex items-center justify-center">
        {result.status === 'pending' && <Spinner />}
        {result.status === 'completed' && result.imageUrl && (
          <img src={result.imageUrl} alt={result.prompt} className="w-full h-full object-cover" />
        )}
        {result.status === 'error' && (
          <div className="p-4 text-center text-red-400">
            <p>حدث خطأ</p>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-300 text-center">{result.prompt}</p>
      </div>
    </div>
  );
};

export default ResultCard;