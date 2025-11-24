import React, { useState } from 'react';
import { GenerationMode } from '../types';
import ImageIcon from './icons/ImageIcon';
import SparklesIcon from './icons/SparklesIcon';
import SpinnerIcon from './icons/SpinnerIcon';
import UndoIcon from './icons/UndoIcon';
import RedoIcon from './icons/RedoIcon';
import { ASPECT_RATIOS, STYLES, PROMPT_EXAMPLES } from '../constants';

interface ControlPanelProps {
  prompt: string; setPrompt: (p: string) => void;
  negativePrompt: string; setNegativePrompt: (p: string) => void;
  aspectRatio: string; setAspectRatio: (r: string) => void;
  style: string; setStyle: (s: string) => void;
  onGenerate: () => void; isLoading: boolean;
  onEnhancePrompt: () => void; isEnhancingPrompt: boolean;
  onUndoPrompt: () => void; onRedoPrompt: () => void; canUndoPrompt: boolean; canRedoPrompt: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ prompt, setPrompt, negativePrompt, setNegativePrompt, aspectRatio, setAspectRatio, style, setStyle, onGenerate, isLoading, onEnhancePrompt, isEnhancingPrompt, onUndoPrompt, onRedoPrompt, canUndoPrompt, canRedoPrompt }) => {
  const [generatedPrompts, setGeneratedPrompts] = useState<string[]>([]);
  const [isGeneratingPrompts, setIsGeneratingPrompts] = useState(false);

  const isGenerateDisabled = isLoading || !prompt;
  const isEnhanceDisabled = !prompt || isEnhancingPrompt || isLoading;
  const isClearDisabled = !prompt && !negativePrompt;
  const handleClear = () => { setPrompt(''); setNegativePrompt(''); };
  const examples = PROMPT_EXAMPLES.IMAGE;

  // Generate creative prompts
  const generateNewPrompts = () => {
    const themes = [
      "cyberpunk", "steampunk", "fantasy", "sci-fi", "nature", "urban", "cosmic", "underwater",
      "desert", "forest", "mountain", "digital", "neon", "vintage", "futuristic", "mystical"
    ];

    const subjects = [
      "robot", "dragon", "castle", "spaceship", "warrior", "mage", "cityscape", "landscape",
      "portal", "crystal", "phoenix", "wolf", "tiger", "eagle", "butterfly", "flower",
      "tree", "waterfall", "sunset", "storm", "galaxy", "planet", "nebula", "lighthouse"
    ];

    const styles = [
      "photorealistic", "artistic", "cinematic", "dramatic", "ethereal", "vibrant",
      "detailed", "atmospheric", "glowing", "shimmering", "epic", "serene", "dynamic"
    ];

    const lighting = [
      "golden hour", "neon lights", "soft glow", "dramatic shadows", "aurora lights",
      "moonlight", "candlelight", "spotlight", "ambient lighting", "backlighting"
    ];

    const newPrompts = [];
    for (let i = 0; i < 4; i++) {
      const theme = themes[Math.floor(Math.random() * themes.length)];
      const subject = subjects[Math.floor(Math.random() * subjects.length)];
      const styleDesc = styles[Math.floor(Math.random() * styles.length)];
      const lightDesc = lighting[Math.floor(Math.random() * lighting.length)];

      const promptVariations = [
        `A ${styleDesc} ${theme} ${subject} with ${lightDesc}`,
        `${styleDesc.charAt(0).toUpperCase() + styleDesc.slice(1)} ${subject} in ${theme} style, ${lightDesc}`,
        `${theme.charAt(0).toUpperCase() + theme.slice(1)} ${subject}, ${styleDesc}, ${lightDesc}`,
        `A ${subject} with ${styleDesc} ${theme} aesthetics and ${lightDesc}`
      ];

      newPrompts.push(promptVariations[Math.floor(Math.random() * promptVariations.length)]);
    }

    return newPrompts;
  };

  // Auto-generate new prompts every 20 seconds
  React.useEffect(() => {
    // Generate initial prompts
    setGeneratedPrompts(generateNewPrompts());

    const interval = setInterval(() => {
      setIsGeneratingPrompts(true);
      // Small delay to show the generating state
      setTimeout(() => {
        setGeneratedPrompts(generateNewPrompts());
        setIsGeneratingPrompts(false);
      }, 500);
    }, 20000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col h-full p-4 lg:p-6 bg-slate-900/60 border-r border-slate-800/50 lg:border-r lg:border-b-0 border-b">
      <div className="flex-grow overflow-y-auto space-y-5 lg:space-y-6 pr-1">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base lg:text-lg font-semibold text-slate-200">Create an Image</h2>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="prompt" className="block text-sm font-medium text-slate-300">Your Vision</label>
            <div className="flex items-center gap-1">
              <button onClick={onUndoPrompt} disabled={!canUndoPrompt} className="p-2.5 lg:p-1.5 rounded-md text-slate-400 hover:bg-slate-700 hover:text-slate-100 disabled:text-slate-600 disabled:hover:bg-transparent" title="Undo (Ctrl+Z)">
                <UndoIcon className="w-4 h-4" />
              </button>
              <button onClick={onRedoPrompt} disabled={!canRedoPrompt} className="p-2.5 lg:p-1.5 rounded-md text-slate-400 hover:bg-slate-700 hover:text-slate-100 disabled:text-slate-600 disabled:hover:bg-transparent" title="Redo (Ctrl+Y)">
                <RedoIcon className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <button
                onClick={onEnhancePrompt}
                disabled={isEnhanceDisabled}
                className="group flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-md text-cyan-400 hover:text-cyan-300 hover:bg-slate-700/50 disabled:text-slate-500 disabled:hover:bg-transparent border border-transparent hover:border-cyan-500/20 transition-all duration-200"
              >
                {isEnhancingPrompt ? (
                  <>
                    <div className="relative w-4 h-4">
                      {/* Outer spinning ring */}
                      <div className="absolute inset-0 border-2 border-slate-600 rounded-full"></div>
                      {/* Inner dynamic spinning ring */}
                      <div className="absolute inset-0 border-2 border-transparent border-t-cyan-400 border-r-cyan-300 rounded-full animate-spin"></div>
                      {/* Pulsing center dot */}
                      <div className="absolute inset-[6px] bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
                    </div>
                    <span>Enhancing</span>
                    <div className="flex space-x-[2px] ml-1">
                      <div className="w-[3px] h-[3px] bg-cyan-400 rounded-full animate-bounce"></div>
                      <div className="w-[3px] h-[3px] bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-[3px] h-[3px] bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-4 h-4 group-hover:animate-pulse" />
                    <span>Enhance</span>
                  </>
                )}
              </button>
              <button
                onClick={handleClear}
                disabled={isClearDisabled}
                className="text-xs font-semibold px-2 py-1 rounded-md text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 disabled:text-slate-500 disabled:hover:bg-transparent"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            id="prompt"
            rows={3}
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="✨ Describe your vision... (e.g., A cyberpunk samurai in neon-lit Tokyo streets, rain-soaked, cinematic lighting, ultra-detailed)"
            className="w-full p-2 lg:p-3 bg-slate-800 border border-slate-700 rounded-md text-slate-200 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:border-cyan-500 text-sm lg:text-base outline-none transition-all"
          />
          <div className="mt-3 space-y-2">
            <div className="flex flex-wrap gap-2 transition-all duration-500">
              {isGeneratingPrompts ? (
                // Show loading state while generating
                Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={`loading-${index}`}
                    className="text-xs px-3 py-2 rounded bg-slate-800 border border-slate-700 overflow-hidden relative"
                  >
                    <div className="w-32 h-4 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 bg-[length:200%_100%] animate-shimmer rounded"></div>
                  </div>
                ))
              ) : (
                generatedPrompts.map((prompt, index) =>
                  <button
                    key={`generated-${index}-${Date.now()}`}
                    onClick={() => setPrompt(prompt)}
                    className="text-xs lg:text-sm px-3 lg:px-4 py-2 lg:py-2.5 rounded bg-slate-800 text-slate-400 hover:text-cyan-300 hover:bg-slate-700 transition-all duration-300 animate-fade-in border border-slate-700 hover:border-cyan-500/30"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {prompt.length > 50 ? prompt.substring(0, 47) + '...' : prompt}
                  </button>
                )
              )}
            </div>
            <div className="flex justify-center mt-2">
              <div className="text-xs text-slate-400 flex items-center gap-1.5 bg-slate-800/40 px-3 py-1.5 rounded-full border border-slate-700/50">
                {isGeneratingPrompts ? (
                  <>
                    <div className="w-3 h-3 border border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin"></div>
                    <span>Generating new prompts...</span>
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <span>New prompts every 20s</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <hr className="border-slate-800" />
        <section className="space-y-4">
          <h3 className="text-base font-semibold text-slate-300">Image Settings</h3>
          <div>
            <label htmlFor="aspectRatio" className="block text-sm font-medium text-slate-300 mb-2">Aspect Ratio</label>
            <select
              id="aspectRatio"
              value={aspectRatio}
              onChange={e => setAspectRatio(e.target.value)}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-slate-200 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:border-cyan-500 outline-none transition-all"
            >
              {ASPECT_RATIOS.map(r =>
                <option key={r.value} value={r.value}>{r.label} ({r.value})</option>
              )}
            </select>
          </div>
          <div>
            <label htmlFor="style" className="block text-sm font-medium text-slate-300 mb-2">Style</label>
            <select
              id="style"
              value={style}
              onChange={e => setStyle(e.target.value)}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-slate-200 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:border-cyan-500 outline-none transition-all"
            >
              {STYLES.map(s =>
                <option key={s.value} value={s.value}>{s.label}</option>
              )}
            </select>
          </div>
          <div>
            <label htmlFor="negativePrompt" className="block text-sm font-medium text-slate-300 mb-2">
              Negative Prompt <span className="text-slate-500">(What to avoid)</span>
            </label>
            <textarea
              id="negativePrompt"
              rows={2}
              value={negativePrompt}
              onChange={e => setNegativePrompt(e.target.value)}
              placeholder="e.g., blurry, watermark, distorted"
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-slate-200 focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 focus:border-cyan-500 outline-none transition-all"
            />
          </div>
        </section>
      </div>
      <div className="flex-shrink-0 pt-6">
        <button
          onClick={onGenerate}
          disabled={isGenerateDisabled}
          className="group relative w-full overflow-hidden bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 border border-cyan-500/30 text-white font-semibold py-4 px-6 rounded-lg hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-500/20 disabled:from-slate-800 disabled:to-slate-800 disabled:border-slate-600 disabled:text-slate-500 disabled:cursor-not-allowed disabled:opacity-60 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transform hover:-translate-y-0.5 active:scale-[0.98]"
        >
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-sky-500/10 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Content */}
          <div className="relative flex items-center justify-center gap-3">
            {isLoading ? (
              <>
                <div className="relative w-5 h-5">
                  {/* Outer ring */}
                  <div className="absolute inset-0 border-2 border-slate-600 rounded-full"></div>
                  {/* Spinning ring */}
                  <div className="absolute inset-0 border-2 border-transparent border-t-cyan-400 border-r-cyan-300 rounded-full animate-spin"></div>
                  {/* Inner pulsing core */}
                  <div className="absolute inset-[6px] bg-cyan-400 rounded-full animate-pulse opacity-70"></div>
                </div>
                <span className="text-base">Generating</span>
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                <span className="text-base">Generate Image</span>
                <div className="w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity"></div>
              </>
            )}
          </div>

          {/* Subtle shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-shimmer-pass transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;