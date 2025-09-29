import React, { useState } from 'react';
import type { EditedImageResult, OriginalImage } from './types';
import ImageUploader from './components/ImageUploader';
import ResultCard from './components/ResultCard';
import ImageViewer from './components/ImageViewer';
import { EDIT_PROMPTS } from './constants';
import { editImageWithNanoBanana } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<OriginalImage | null>(null);
  const [results, setResults] = useState<EditedImageResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = (image: OriginalImage) => {
    setOriginalImage(image);
    setResults([]);
    setError(null);
    setSelectedImage(null);
  };

  const handleProcessImages = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);

    const initialResults = EDIT_PROMPTS.map((prompt, index) => ({
      id: index,
      prompt,
      imageUrl: null,
      status: 'pending' as const,
    }));
    setResults(initialResults);

    let hasErrors = false;

    await Promise.allSettled(
      initialResults.map(async (result) => {
        try {
          const newImageUrl = await editImageWithNanoBanana(
            originalImage.base64,
            originalImage.file.type,
            result.prompt
          );
          setResults((prev) =>
            prev.map((r) =>
              r.id === result.id ? { ...r, imageUrl: newImageUrl, status: 'completed' } : r
            )
          );
        } catch (err) {
          hasErrors = true;
          setResults((prev) =>
            prev.map((r) =>
              r.id === result.id ? { ...r, status: 'error' } : r
            )
          );
          console.error(`Error processing prompt "${result.prompt}":`, err);
        }
      })
    );

    if (hasErrors) {
        setError("حدثت أخطاء أثناء معالجة بعض الصور. يرجى التحقق من النتائج.");
    }

    setIsProcessing(false);
  };
  
  const handleReset = () => {
    setOriginalImage(null);
    setResults([]);
    setError(null);
    setSelectedImage(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-8">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            محرر الصور السحري
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            ارفع صورة وشاهد إبداع الذكاء الاصطناعي مع Nano Banana
          </p>
        </header>

        <main>
          {!originalImage && <ImageUploader onImageUpload={handleImageUpload} />}

          {originalImage && (
            <div className="flex flex-col items-center gap-8">
              <div className="text-center">
                 <h2 className="text-2xl font-bold mb-4">صورتك الأصلية</h2>
                 <img
                    src={`data:${originalImage.file.type};base64,${originalImage.base64}`}
                    alt="Original Upload"
                    className="max-w-sm w-full h-auto rounded-xl shadow-lg border-4 border-gray-700"
                />
              </div>

              <div className="flex gap-4">
                 <button
                    onClick={handleProcessImages}
                    disabled={isProcessing}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg text-lg transform hover:scale-105"
                  >
                    {isProcessing ? 'جاري المعالجة...' : 'ابدأ التعديل'}
                 </button>
                 <button
                    onClick={handleReset}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg text-lg"
                  >
                    تغيير الصورة
                 </button>
              </div>
            </div>
          )}
          
          {error && <p className="text-center text-red-400 mt-4">{error}</p>}

          {results.length > 0 && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-8">النتائج</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {results.map((result) => (
                  <ResultCard 
                    key={result.id} 
                    result={result} 
                    onImageClick={setSelectedImage}
                  />
                ))}
              </div>
            </div>
          )}
        </main>

        {selectedImage && (
            <ImageViewer imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </div>
    </div>
  );
};

export default App;