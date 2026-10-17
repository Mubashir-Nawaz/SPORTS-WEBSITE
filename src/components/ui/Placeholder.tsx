import React from 'react';

interface PlaceholderProps {
  label: string;
  className?: string;
}

/**
 * Honest B2B Fact Placeholder
 * Displays visually distinct badges for unconfirmed data in development
 * in strict accordance with AGENTS.md honesty rules.
 */
export const Placeholder: React.FC<PlaceholderProps> = ({ label, className = '' }) => {
  return (
    <span
      className={`confirm-placeholder ${className}`}
      title="This value is pending owner verification"
    >
      [{label}]
    </span>
  );
};
