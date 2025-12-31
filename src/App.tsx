import React, { useState, useEffect } from 'react';
import Controls from './components/Controls';
import ImageDisplay from './components/ImageDisplay';
import Gallery from './components/Gallery';
import { generateEyeSvg } from './utils/svgGenerator';
import { GenerationSettings, GeneratedImage, EyeColor, EyePattern } from './types';
import { Sparkles } from 'lucide-react';

const DEFAULT_SETTINGS: GenerationSettings = {
    color: EyeColor.GOLDEN,
    pattern: EyePattern.CLASSIC
};

const App: React.FC = () => {
    const [settings, setSettings] = useState<GenerationSettings>(DEFAULT_SETTINGS);
    const [isGenerating, setIsGenerating] = useState(false);
    const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
    const [history, setHistory] = useState<GeneratedImage[]>([]);

    // Sticky header effect
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Real-time preview - auto-generate when settings change
    useEffect(() => {
        setIsGenerating(true);

        // Small delay for smooth UX
        const timer = setTimeout(() => {
            const imageUrl = generateEyeSvg(settings);

            const newImage: GeneratedImage = {
                id: crypto.randomUUID(),
                url: imageUrl,
                prompt: `${settings.color} - ${settings.pattern}`,
                createdAt: Date.now()
            };

            setCurrentImage(newImage);
            setIsGenerating(false);
        }, 150); // Faster response for real-time feel

        return () => clearTimeout(timer);
    }, [settings]); // Regenerate whenever settings change

    const handleGenerate = () => {
        // Add to history when user explicitly clicks generate
        if (currentImage) {
            setHistory(prev => [currentImage, ...prev].slice(0, 10)); // Keep last 10
        }
    };
    return (
        <div className="min-h-screen lg:h-screen bg-zinc-950 text-zinc-100 lg:overflow-hidden flex flex-col selection:bg-yellow-900 selection:text-yellow-100">

            {/* Navbar - Compact */}
            <nav className="flex-none bg-zinc-950/90 border-b border-zinc-800 py-3 px-6 z-50 sticky top-0 lg:static">
                <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-yellow-600/20 p-1.5 rounded-full border border-yellow-600/30">
                            <Sparkles className="w-5 h-5 text-yellow-500" />
                        </div>
                        <h1 className="text-xl font-bold brand-font tracking-tight text-white">
                            Hypnotic<span className="text-yellow-600">Gaze</span>
                        </h1>
                    </div>
                    <div className="text-[10px] text-zinc-500 hidden sm:block font-mono">
                        PROCEDURAL SVG GENERATOR
                    </div>
                </div>
            </nav>

            <main className="flex-1 w-full max-w-[1920px] mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:min-h-0">

                {/* Left Column: Visualizer */}
                <div className="lg:col-span-7 flex flex-col space-y-4 lg:min-h-0">
                    <div className="flex-none">
                        <h2 className="text-2xl font-bold brand-font leading-tight text-white">
                            <span className="text-yellow-500">Control Devil</span> Visualization
                        </h2>
                    </div>

                    {/* Image Display - Aspect-video on mobile, Flex fill on desktop */}
                    <div className="w-full relative aspect-video lg:aspect-auto lg:flex-1 lg:min-h-0">
                        <div className="absolute inset-0">
                            <ImageDisplay
                                currentImage={currentImage}
                                isGenerating={isGenerating}
                            />
                        </div>
                    </div>

                    {/* Gallery - Compact strip at bottom */}
                    <div className="flex-none">
                        <Gallery
                            images={history}
                            onSelect={setCurrentImage}
                        />
                    </div>
                </div>

                {/* Right Column: Controls */}
                <div className="lg:col-span-5 flex flex-col lg:min-h-0">
                    <div className="w-full lg:h-full lg:overflow-y-auto pr-2 custom-scrollbar">
                        <Controls
                            settings={settings}
                            setSettings={setSettings}
                            onGenerate={handleGenerate}
                            isGenerating={isGenerating}
                        />

                        {/* Info/Disclaimer */}
                        <div className="mt-4 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800/50 text-[10px] text-zinc-500 leading-relaxed">
                            <p className="font-semibold text-zinc-400 mb-1">Real-Time Preview</p>
                            <span className="text-yellow-500/80">
                                Patterns update instantly. Click "Save to History" to preserve.
                            </span>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default App;
