import React from 'react';
import { EyeColor, EyePattern, GenerationSettings } from '../types';
import { Palette, Wand2, Hexagon, Save } from 'lucide-react';
import { getPalette } from '../utils/svgGenerator/palettes';

interface ControlsProps {
    settings: GenerationSettings;
    setSettings: React.Dispatch<React.SetStateAction<GenerationSettings>>;
    onGenerate: () => void;
    isGenerating: boolean;
}

const Controls: React.FC<ControlsProps> = ({ settings, setSettings, onGenerate, isGenerating }) => {

    const handleChange = (key: keyof GenerationSettings, value: any) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-6 rounded-2xl shadow-2xl space-y-8">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <h3 className="text-xl font-bold text-white brand-font flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-yellow-500" /> Configuration
                </h3>
                <span className="text-[10px] font-mono uppercase text-zinc-500 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                    Real-time
                </span>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
                <label className="text-zinc-400 text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                    <Palette className="w-3 h-3 text-yellow-500" /> Iris Color
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                    {Object.entries(EyeColor).map(([key, value]) => {
                        const palette = getPalette(value);
                        const isSelected = settings.color === value;
                        return (
                            <button
                                key={key}
                                onClick={() => handleChange('color', value)}
                                className={`group relative flex flex-col items-center justify-center p-2 rounded-xl border transition-all duration-300 ${isSelected
                                    ? 'bg-zinc-800 border-yellow-500/50 shadow-[0_0_15px_-3px_rgba(234,179,8,0.2)]'
                                    : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800'
                                    }`}
                            >
                                <div
                                    className={`w-6 h-6 rounded-full mb-2 shadow-inner border border-white/10 ${isSelected ? 'scale-110' : 'scale-100 group-hover:scale-110'} transition-transform duration-300`}
                                    style={{ background: `linear-gradient(135deg, ${palette.irisStart}, ${palette.irisEnd})` }}
                                ></div>
                                <span className={`text-[10px] uppercase font-medium truncate w-full text-center ${isSelected ? 'text-yellow-500' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                                    {key.replace('_', ' ')}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Pattern Selection */}
            <div className="space-y-3">
                <label className="text-zinc-400 text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                    <Hexagon className="w-3 h-3 text-yellow-500" /> Iris Pattern
                </label>
                <div className="grid grid-cols-2 gap-2 h-64 overflow-y-auto pr-1 custom-scrollbar">
                    {Object.entries(EyePattern).map(([key, value]) => {
                        const isSelected = settings.pattern === value;
                        return (
                            <button
                                key={key}
                                onClick={() => handleChange('pattern', value)}
                                className={`relative text-left px-3 py-3 rounded-xl border transition-all duration-200 flex items-center justify-between group ${isSelected
                                    ? 'bg-zinc-800 border-yellow-500/50 shadow-[0_0_15px_-3px_rgba(234,179,8,0.2)]'
                                    : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800'
                                    }`}
                            >
                                <span className={`text-xs font-medium uppercase tracking-tight ${isSelected ? 'text-yellow-500' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                                    {value}
                                </span>
                                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,1)]"></div>}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="pt-2">
                <button
                    onClick={onGenerate}
                    disabled={isGenerating}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold brand-font text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${isGenerating
                        ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-zinc-700'
                        : 'bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black border border-yellow-400/50 shadow-[0_0_20px_rgba(234,179,8,0.25)] hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]'
                        }`}
                >
                    <Save className="w-4 h-4" />
                    {isGenerating ? 'Processing...' : 'Save Design'}
                </button>
                <p className="text-[10px] text-zinc-600 text-center mt-3 font-mono">
                    Designs are automatically previewed
                </p>
            </div>
        </div>
    );
};

export default Controls;
