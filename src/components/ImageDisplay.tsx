import React, { useState } from 'react';
import { Download, Maximize2, X } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ImageDisplayProps {
    currentImage: GeneratedImage | null;
    isGenerating: boolean;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ currentImage, isGenerating }) => {
    const [isFullscreen, setIsFullscreen] = useState(false);

    const handleDownload = () => {
        if (currentImage) {
            const link = document.createElement('a');
            link.href = currentImage.url;
            link.download = `hypnotic-eyes-${Date.now()}.svg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <>
            <div className="relative w-full aspect-video max-w-5xl mx-auto bg-zinc-950 rounded-xl overflow-hidden border-2 border-zinc-800 shadow-2xl flex items-center justify-center group transition-all duration-500">
                {isGenerating ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                        <div className="w-16 h-16 border-4 border-yellow-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-yellow-600 font-bold tracking-widest brand-font animate-pulse">
                            GENERATING PATTERN...
                        </p>
                    </div>
                ) : currentImage ? (
                    <>
                        <img
                            src={currentImage.url}
                            alt="Generated Hypnotic Eyes"
                            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                            <div className="flex gap-4 justify-center">
                                <button
                                    onClick={handleDownload}
                                    className="p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full text-white transition-colors"
                                    title="Download"
                                >
                                    <Download className="w-6 h-6" />
                                </button>
                                <button
                                    className="p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full text-white transition-colors"
                                    title="View Fullscreen"
                                    onClick={() => setIsFullscreen(true)}
                                >
                                    <Maximize2 className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="text-zinc-700 flex flex-col items-center p-8 text-center border-2 border-dashed border-zinc-800 rounded-lg m-8">
                        <EyeIconPlaceholder />
                        <p className="mt-4 font-light tracking-wide text-zinc-500">No pattern generated yet.</p>
                    </div>
                )}

                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-yellow-600/30"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-600/30"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-yellow-600/30"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-yellow-600/30"></div>
            </div>

            {/* Fullscreen Overlay */}
            {isFullscreen && currentImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center animate-in fade-in duration-200 cursor-zoom-out"
                    onClick={() => setIsFullscreen(false)}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsFullscreen(false);
                        }}
                        className="absolute top-6 right-6 p-4 bg-zinc-800 hover:bg-zinc-700 rounded-full text-white transition-colors border border-zinc-600 z-[110] shadow-xl group"
                        title="Close Fullscreen"
                    >
                        <X className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    </button>
                    <img
                        src={currentImage.url}
                        alt="Fullscreen View"
                        className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(234,179,8,0.2)] cursor-default"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </>
    );
};

const EyeIconPlaceholder = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-24 h-24 opacity-20"
    >
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="6" strokeDasharray="4 4" />
    </svg>
);

export default ImageDisplay;
