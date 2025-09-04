import React from 'react';
import { OutputResult } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import SpinnerIcon from './icons/SpinnerIcon';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface OutputDisplayProps {
  isLoading: boolean;
  loadingMessage: string;
  output: OutputResult | null;
  error: string | null;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ isLoading, loadingMessage, output, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center text-slate-300 relative">
          {/* Modern Loading Spinner */}
          <div className="relative mx-auto w-24 h-24 mb-8">
            {/* Base ring */}
            <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
            {/* Primary spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-cyan-400 animate-spin"></div>
            {/* Secondary counter-spinning ring */}
            <div className="absolute inset-1 rounded-full border border-transparent border-b-sky-400 border-l-sky-400 animate-spin" style={{animationDirection: 'reverse', animationDuration: '2s'}}></div>
            {/* Inner ring */}
            <div className="absolute inset-3 rounded-full border border-slate-600"></div>
            {/* Pulsing center */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-cyan-500/30 to-indigo-500/30 animate-pulse"></div>
            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
          </div>
          
          {/* Loading Text */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-200">
              {loadingMessage}
            </h3>
            <p className="text-sm text-slate-400">
              Please keep this window open.
            </p>
            
            {/* Progress Indicator */}
            <div className="flex justify-center space-x-2 mt-6">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
        </div>
      );
    }

    if (error) {
        const getErrorInfo = (errorMessage: string) => {
            let title = "Generation Failed";
            let message = "An unexpected error occurred while creating your asset.";
            let suggestion = "Try modifying your prompt or attempt the generation again. If the issue persists, check the technical details below for more information.";
            const lowerCaseError = errorMessage.toLowerCase();

            if (lowerCaseError.includes('safety') || lowerCaseError.includes('policy')) {
                title = "Content Policy Issue";
                message = "Your request couldn't be completed because the prompt or image might not align with our safety policies.";
                suggestion = "Please adjust your prompt or use a different source image and try again. Avoid content that could be interpreted as harmful or explicit.";
            } else if (lowerCaseError.includes('no image was generated')) {
                title = "Could Not Generate";
                message = "The AI model was unable to produce an output from the provided prompt.";
                suggestion = "This can happen with highly abstract or conflicting ideas. Try making your prompt more descriptive, clear, and specific.";
            } else if (lowerCaseError.includes('no download link')) {
                title = "Video Retrieval Failed";
                message = "The video was generated successfully, but we were unable to retrieve it.";
                suggestion = "This is usually a temporary issue. Please try generating the video again in a few moments.";
            } else if (lowerCaseError.includes('fetch') || lowerCaseError.includes('network')) {
                title = "Network Error";
                message = "There was a problem connecting to the generation service.";
                suggestion = "Please check your internet connection. If it's stable, the service may be experiencing high traffic. Please wait a moment and try again.";
            } else if (lowerCaseError.includes('api key')) {
                title = "Application Configuration Error";
                message = "The application is not configured correctly to communicate with the AI service.";
                suggestion = "This is a technical issue with the application itself, not your prompt. The application owner will need to resolve this.";
            }

            return { title, message, suggestion, originalError: errorMessage };
        };
        
        const { title, message, suggestion, originalError } = getErrorInfo(error);

        return (
            <div className="text-center max-w-lg mx-auto bg-slate-900/50 p-8 rounded-xl border border-red-500/30 shadow-2xl shadow-black/30 animate-slide-in">
                <AlertTriangleIcon className="w-12 h-12 mx-auto text-red-500" />
                <h3 className="font-bold text-xl mt-4 text-red-400">{title}</h3>
                <p className="mt-3 text-sm text-slate-300">{message}</p>
                <p className="mt-4 text-xs text-slate-400 bg-slate-800 p-3 rounded-md">{suggestion}</p>
                
                <details className="mt-6 text-left">
                    <summary className="text-xs text-slate-500 cursor-pointer hover:text-slate-400 transition-colors">
                        Show technical details
                    </summary>
                    <p className="mt-2 text-xs text-slate-500 bg-brand-dark p-3 rounded font-mono break-all">
                        {originalError}
                    </p>
                </details>
            </div>
        );
    }
    
    if (output) {
      return (
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 h-full animate-slide-in" style={{ animationDelay: '100ms' }}>
          <div className="flex-1 min-h-0 bg-black/50 rounded-lg overflow-hidden shadow-2xl shadow-black/30 border border-slate-700 flex justify-center items-center">
            {output.type === 'image' ? (
              <img src={output.url} alt={output.prompt} className="max-w-full max-h-full object-contain" />
            ) : (
              <video src={output.url} controls autoPlay loop className="max-w-full max-h-full object-contain" />
            )}
          </div>
          <div className="flex-shrink-0 bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-sm">
            <h3 className="font-semibold text-brand-light mb-2">Generation Details</h3>
            <div className="space-y-2">
                <p className="text-slate-400"><strong className="text-slate-200">Prompt:</strong> {output.prompt}</p>
                <p className="text-slate-400"><strong className="text-slate-200">Model:</strong> {output.model}</p>
            </div>
            {output.type === 'video' && (
                 <a href={output.url} download={`akash-studio-video.mp4`} className="block w-full text-center mt-4 bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 transition-colors">
                    Download Video
                </a>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="text-center text-slate-500">
        <SparklesIcon className="w-16 h-16 mx-auto text-slate-700 animate-icon-bob" />
        <h2 className="mt-4 text-xl font-bold text-slate-400">Your creations will appear here</h2>
        <p className="mt-2 max-w-md mx-auto">
          Use the controls on the left to describe your vision and let our AI bring it to life.
        </p>
      </div>
    );
  };

  return (
    <div className={`flex-grow p-8 flex items-center justify-center bg-brand-dark overflow-auto ${isLoading ? 'animate-background-pulse' : ''}`}>
      {renderContent()}
    </div>
  );
};

export default OutputDisplay;