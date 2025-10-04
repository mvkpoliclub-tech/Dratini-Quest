
import React from 'react';

interface ActionButtonsProps {
  choices: string[];
  onAction: (choice: string) => void;
  disabled: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ choices, onAction, disabled }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {choices.map((choice, index) => (
        <button
          key={index}
          onClick={() => onAction(choice)}
          disabled={disabled}
          className="bg-blue-600 text-white text-xs px-4 py-3 rounded-md border-b-4 border-blue-800 hover:bg-blue-500 active:border-b-0 active:translate-y-1 transition-all duration-150 disabled:bg-slate-500 disabled:border-slate-700 disabled:cursor-not-allowed"
        >
          {choice}
        </button>
      ))}
    </div>
  );
};

export default ActionButtons;
