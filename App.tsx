import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import OutputDisplay from './components/OutputDisplay';
import HistoryPanel from './components/HistoryPanel';
import { GenerationMode } from './types';
import type { OutputResult, PromptSophistication } from './types';
import { enhancePrompt } from './services/geminiService';
import { generateImageHuggingFace as generateImage } from './services/huggingfaceService';
import { IMAGE_MODEL, VIDEO_LOADING_MESSAGES, ASPECT_RATIOS, STYLES, PROMPT_SOPHISTICATION_LEVELS } from './constants';

// remove problematic undo import
function useUndoLocal<T>(initial: T) {
  const [state, setState] = React.useState<{ past: T[]; present: T; future: T[] }>({ past: [], present: initial, future: [] });
  const undo = React.useCallback(() => setState(s => s.past.length ? { past: s.past.slice(0, -1), present: s.past[s.past.length - 1], future: [s.present, ...s.future] } : s), []);
  const redo = React.useCallback(() => setState(s => s.future.length ? { past: [...s.past, s.present], present: s.future[0], future: s.future.slice(1) } : s), []);
  const set = React.useCallback((val: T) => setState(s => val === s.present ? s : { past: [...s.past, s.present], present: val, future: [] }), []);
  return { state: state.present, set, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}

const App: React.FC = () => {
  // Common state
  const [prompt, setPrompt] = useState<string>('');
  const { state: promptState, set: setPromptState, undo: onUndoPrompt, redo: onRedoPrompt, canUndo: canUndoPrompt, canRedo: canRedoPrompt } = useUndoLocal('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [output, setOutput] = useState<OutputResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generationHistory, setGenerationHistory] = useState<OutputResult[]>([]);
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState<boolean>(false);
  const [promptSophistication, setPromptSophistication] = useState<PromptSophistication>(PROMPT_SOPHISTICATION_LEVELS[0].value);

  // Image-specific state
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [style, setStyle] = useState<string>('None');
  const [negativePrompt, setNegativePrompt] = useState<string>('');

  // Video loading message cycler
  useEffect(() => {
    // FIX: To resolve a type conflict between the browser's `setInterval` (returning `number`) and
    // Node.js's `setInterval` (returning `Timeout`), we explicitly use `window.setInterval` and
    // `window.clearInterval` to ensure the browser's timer functions are used.
    let interval: number | null = null;
    if (isLoading) {
      let messageIndex = 0;
      setLoadingMessage(VIDEO_LOADING_MESSAGES[messageIndex]);
      interval = window.setInterval(() => {
        messageIndex = (messageIndex + 1) % VIDEO_LOADING_MESSAGES.length;
        setLoadingMessage(VIDEO_LOADING_MESSAGES[messageIndex]);
      }, 5000);
    }
    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isLoading]);

  const handleEnhancePrompt = useCallback(async () => {
    if (!prompt) return;
    setIsEnhancingPrompt(true);
    setError(null);
    try {
      const enhanced = await enhancePrompt(prompt, 'image', promptSophistication);
      if (enhanced && enhanced !== prompt) {
        setPrompt(enhanced);
      } else {
        setError('Could not enhance prompt. Please try again.');
      }
    } catch (e) {
      console.error('Error enhancing prompt:', e);
      setError(e instanceof Error ? e.message : 'Failed to enhance prompt. Please check your connection and try again.');
    } finally {
      setIsEnhancingPrompt(false);
    }
  }, [prompt, promptSophistication, setPrompt]);

  const addResultToHistory = (newOutput: OutputResult) => {
    setOutput(newOutput);
    setGenerationHistory(prev => [newOutput, ...prev]);
  };

  const handleGenerateImage = useCallback(async () => {
    setIsLoading(true);
    setLoadingMessage('Generating your masterpiece...');
    setError(null);
    setOutput(null);

    try {
      const imageUrl = await generateImage(prompt);
      addResultToHistory({ type: 'image', url: imageUrl, prompt, model: IMAGE_MODEL });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [prompt, negativePrompt, aspectRatio, style]);

  const handleGenerate = () => handleGenerateImage();

  const handleSelectHistoryItem = (selectedOutput: OutputResult) => {
    setOutput(selectedOutput);
  };

  const handleClearHistory = () => {
    const isOutputInHistory = generationHistory.some(item => item.url === output?.url);
    setGenerationHistory([]);
    if (isOutputInHistory) {
      setOutput(null);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-900 text-brand-light font-sans">
      <Header />
      <div className="flex-grow flex flex-col lg:flex-row min-h-0 relative overflow-hidden">
        <aside className="w-full lg:w-[380px] flex-shrink-0 z-10 h-auto lg:h-full overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-800/50">
          <ControlPanel
            prompt={prompt} setPrompt={setPrompt}
            negativePrompt={negativePrompt} setNegativePrompt={setNegativePrompt}
            aspectRatio={aspectRatio} setAspectRatio={setAspectRatio}
            style={style} setStyle={setStyle}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            onEnhancePrompt={handleEnhancePrompt} isEnhancingPrompt={isEnhancingPrompt}
            onUndoPrompt={onUndoPrompt} onRedoPrompt={onRedoPrompt}
            canUndoPrompt={canUndoPrompt} canRedoPrompt={canRedoPrompt}
          />
        </aside>
        <main className="flex-grow flex flex-col min-w-0 min-h-0">
          <OutputDisplay isLoading={isLoading} loadingMessage={loadingMessage} output={output} error={error} />
        </main>
        <aside className="w-full lg:w-[320px] flex-shrink-0 z-10 h-auto lg:h-full overflow-y-auto border-t lg:border-t-0 lg:border-l border-slate-800/50">
          <HistoryPanel history={generationHistory} onSelect={handleSelectHistoryItem} onClear={handleClearHistory} selectedUrl={output?.url} />
        </aside>
      </div>
    </div>
  );
};

export default App;
