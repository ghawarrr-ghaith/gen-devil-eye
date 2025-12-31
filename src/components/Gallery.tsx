import React from 'react';
import { GeneratedImage } from '../types';
import { Clock } from 'lucide-react';

interface GalleryProps {
    images: GeneratedImage[];
    onSelect: (image: GeneratedImage) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onSelect }) => {
    if (images.length === 0) return null;

    return (
        <div className="mt-12 border-t border-zinc-900 pt-8">
            <div className="flex items-center gap-2 mb-4 text-zinc-400">
                <Clock className="w-4 h-4" />
                <h4 className="text-sm font-bold uppercase tracking-widest">Recent Patterns</h4>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {images.map((img) => (
                    <button
                        key={img.id}
                        onClick={() => onSelect(img)}
                        className="relative flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border border-zinc-800 hover:border-yellow-600 transition-all focus:outline-none focus:ring-2 focus:ring-yellow-600/50"
                    >
                        <img src={img.url} alt="History" className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
