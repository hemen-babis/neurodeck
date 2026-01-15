'use client';

import { useState, useRef, useEffect } from 'react';
import { Model } from '@/types';
import { AVAILABLE_MODELS } from '@/lib/models';

interface ModelSelectorProps {
  selectedModel: Model;
  onModelChange: (model: Model) => void;
}

const categoryColors: Record<string, string> = {
  auto: 'bg-gradient-to-r from-purple-500 to-pink-500',
  reasoning: 'bg-blue-500',
  fast: 'bg-green-500',
  coding: 'bg-orange-500',
  safety: 'bg-red-500',
  transcription: 'bg-cyan-500',
};

const categoryLabels: Record<string, string> = {
  auto: 'Smart',
  reasoning: 'Reasoning',
  fast: 'Fast',
  coding: 'Code',
  safety: 'Safe',
  transcription: 'Audio',
};

export default function ModelSelector({
  selectedModel,
  onModelChange,
}: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <span className={`w-2 h-2 rounded-full ${categoryColors[selectedModel.category]}`} />
        <span className="font-medium text-gray-900 dark:text-gray-100">
          {selectedModel.name}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        >
          <path
            fillRule="evenodd"
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 z-50">
          {AVAILABLE_MODELS.map((model) => (
            <button
              key={model.id}
              onClick={() => {
                onModelChange(model);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                selectedModel.id === model.id
                  ? 'bg-primary-50 dark:bg-primary-900/20'
                  : ''
              } ${model.id === 'auto' ? 'border-b border-gray-200 dark:border-gray-700' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${categoryColors[model.category]}`} />
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {model.name}
                </span>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                  model.category === 'auto'
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}>
                  {categoryLabels[model.category]}
                </span>
                {selectedModel.id === model.id && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-primary-600"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 ml-4">
                {model.description}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
