import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Parser teks ringan dan aman (tanpa dangerouslySetInnerHTML) untuk menampilkan
 * penekanan **tebal** dan *miring* di dalam stimulus bacaan dan butir soal.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          return (
            <strong
              key={idx}
              className="font-bold text-amber-300 underline decoration-amber-400/50 decoration-1 underline-offset-4"
            >
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
          return (
            <em key={idx} className="italic text-cyan-200/95">
              {token.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
