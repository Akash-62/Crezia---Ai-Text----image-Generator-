import React from 'react';
import { OutputResult } from '../types';
import ImageIcon from './icons/ImageIcon';
import VideoIcon from './icons/VideoIcon';
import DownloadIcon from './icons/DownloadIcon';

interface HistoryPanelProps {
  history: OutputResult[];
  onSelect: (result: OutputResult) => void;
  onClear: () => void;
  selectedUrl?: string | null;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear, selectedUrl }) => {
  const handleDownload = (e: React.MouseEvent, item: OutputResult) => {
    e.stopPropagation(); // Prevent onSelect from firing
    const link = document.createElement('a');
    link.href = item.url;
    const fileExtension = item.type === 'image' ? 'jpg' : 'mp4';
    const safePrompt = (item.prompt || 'untitled').substring(0, 20).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `akash-studio-${safePrompt}.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-full p-4 lg:p-6 bg-slate-900/50 border-l border-slate-800/50 lg:border-l lg:border-t-0 border-t">
      <div className="flex items-center justify-between mb-3 lg:mb-4 flex-shrink-0">
        <h2 className="text-base lg:text-lg font-semibold text-brand-light">Generation History</h2>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs font-semibold text-slate-400 hover:text-slate-300 transition-colors"
            title="Clear all history"
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex-grow flex items-center justify-center text-center">
          <div className="flex flex-col items-center gap-3 px-4">
            <ImageIcon className="w-16 h-16 text-slate-700" />
            <div>
              <p className="text-sm lg:text-base text-slate-400 font-medium">Your generated images will appear here</p>
              <p className="text-xs text-slate-500 mt-1">Start by creating your first masterpiece!</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-grow overflow-y-auto space-y-3 lg:space-y-4">
          {history.map((item, index) => {
            const isSelected = selectedUrl === item.url;
            return (
              <div key={index} className={`bg-slate-800/50 rounded-lg overflow-hidden border shadow-md transform-gpu transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 ${isSelected ? 'border-cyan-500 ring-2 ring-cyan-500/30 shadow-cyan-500/20' : 'border-slate-700/50 hover:border-slate-600'}`}>
                <button
                  onClick={() => onSelect(item)}
                  className="block w-full aspect-video bg-slate-700 hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500 relative group"
                  aria-label={`Select item: ${item.prompt || 'Untitled'}`}
                >
                  {item.type === 'image' ? (
                    <img src={item.url} alt={item.prompt} className="w-full h-full object-cover" />
                  ) : (
                    <video src={item.url} muted autoPlay loop playsInline className="w-full h-full object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold text-sm">View</span>
                  </div>
                </button>
                <div className="p-3">
                  <p className="text-sm text-slate-200 font-medium truncate" title={item.prompt}>
                    {item.prompt || (item.type === 'image' ? 'Generated Image' : 'Animated Image')}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 text-slate-400">
                      {item.type === 'image' ? <ImageIcon className="w-4 h-4" /> : <VideoIcon className="w-4 h-4" />}
                      <span className="text-xs">{item.model}</span>
                    </div>
                    <button
                      onClick={(e) => handleDownload(e, item)}
                      className="p-1.5 rounded-full hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                      title="Download"
                    >
                      <DownloadIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;