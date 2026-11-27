import React from 'react';

type MathNode =
  | { type: 'text'; value: string }
  | { type: 'frac'; num: MathNode[]; den: MathNode[] }
  | { type: 'sup'; base: MathNode | null; exp: MathNode[] }
  | { type: 'sub'; base: MathNode | null; sub: MathNode[] }
  | { type: 'sqrt'; inner: MathNode[] };

function readBalancedBraces(src: string, startIndex: number): { content: string; nextIndex: number } {
  if (src[startIndex] !== '{') {
    return { content: src[startIndex] ?? '', nextIndex: startIndex + 1 };
  }
  let depth = 0;
  let i = startIndex;
  while (i < src.length) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return {
          content: src.slice(startIndex + 1, i),
          nextIndex: i + 1,
        };
      }
    }
    i++;
  }
  return { content: src.slice(startIndex + 1), nextIndex: src.length };
}

function replaceSymbols(raw: string): string {
  return raw
    .replace(/\\\$/g, '$')
    .replace(/\\%/g, '%')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\\[,;:!]/g, ' ')
    .replace(/\\le\b/g, ' ≤ ')
    .replace(/\\ge\b/g, ' ≥ ')
    .replace(/\\ne\b/g, ' ≠ ')
    .replace(/\\cdot\b/g, ' · ')
    .replace(/\\times\b/g, ' × ')
    .replace(/\\div\b/g, ' ÷ ')
    .replace(/\\pm\b/g, ' ± ')
    .replace(/\\approx\b/g, ' ≈ ')
    .replace(/\\implies\b/g, ' ⇒ ')
    .replace(/\\rightarrow\b/g, ' → ')
    .replace(/\\to\b/g, ' → ')
    .replace(/\\circ\b/g, '°')
    .replace(/\\pi\b/g, 'π')
    .replace(/\s{2,}/g, ' ');
}

function parseMathTokens(input: string): MathNode[] {
  const nodes: MathNode[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      nodes.push({ type: 'text', value: replaceSymbols(textBuf) });
      textBuf = '';
    }
  };

  while (i < input.length) {
    if (input.startsWith('\\frac', i)) {
      flushText();
      let cursor = i + 5;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      const numBlock = readBalancedBraces(input, cursor);
      cursor = numBlock.nextIndex;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      const denBlock = readBalancedBraces(input, cursor);
      nodes.push({
        type: 'frac',
        num: parseMathTokens(numBlock.content),
        den: parseMathTokens(denBlock.content),
      });
      i = denBlock.nextIndex;
      continue;
    }

    if (input.startsWith('\\sqrt', i)) {
      flushText();
      let cursor = i + 5;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      const innerBlock = readBalancedBraces(input, cursor);
      nodes.push({
        type: 'sqrt',
        inner: parseMathTokens(innerBlock.content),
      });
      i = innerBlock.nextIndex;
      continue;
    }

    if (input.startsWith('\\text', i)) {
      flushText();
      let cursor = i + 5;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      const textBlock = readBalancedBraces(input, cursor);
      nodes.push({
        type: 'text',
        value: replaceSymbols(textBlock.content),
      });
      i = textBlock.nextIndex;
      continue;
    }

    if (input.startsWith('\\left', i) && !/[a-zA-Z]/.test(input[i + 5] ?? '')) {
      i += 5;
      continue;
    }

    if (input.startsWith('\\right', i) && !/[a-zA-Z]/.test(input[i + 6] ?? '')) {
      i += 6;
      continue;
    }

    if (input[i] === '^') {
      flushText();
      let cursor = i + 1;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      if (input[cursor] === '{') {
        const expBlock = readBalancedBraces(input, cursor);
        const trimmedExp = expBlock.content.trim();
        if (trimmedExp === '\\circ') {
          nodes.push({ type: 'text', value: '°' });
        } else {
          nodes.push({
            type: 'sup',
            base: null,
            exp: parseMathTokens(expBlock.content),
          });
        }
        i = expBlock.nextIndex;
      } else {
        // Read a single token (minus + digits or single character)
        let end = cursor;
        if (input[end] === '-') end++;
        while (end < input.length && /[0-9a-zA-Z]/.test(input[end])) {
          end++;
          if (!/[0-9]/.test(input[cursor])) break;
        }
        const expStr = input.slice(cursor, Math.max(end, cursor + 1));
        nodes.push({
          type: 'sup',
          base: null,
          exp: parseMathTokens(expStr),
        });
        i = Math.max(end, cursor + 1);
      }
      continue;
    }

    if (input[i] === '_') {
      flushText();
      let cursor = i + 1;
      while (cursor < input.length && input[cursor] === ' ') cursor++;
      if (input[cursor] === '{') {
        const subBlock = readBalancedBraces(input, cursor);
        nodes.push({
          type: 'sub',
          base: null,
          sub: parseMathTokens(subBlock.content),
        });
        i = subBlock.nextIndex;
      } else {
        const ch = input[cursor] ?? '';
        nodes.push({
          type: 'sub',
          base: null,
          sub: parseMathTokens(ch),
        });
        i = cursor + 1;
      }
      continue;
    }

    // Handle escaped punctuation like \$, \%, \{, \}, \;
    if (input[i] === '\\' && i + 1 < input.length && !/[a-zA-Z]/.test(input[i + 1])) {
      textBuf += input.slice(i, i + 2);
      i += 2;
      continue;
    }

    // Handle backslash symbols like \le, \ge, \cdot, \implies
    if (input[i] === '\\') {
      const match = input.slice(i).match(/^\\[a-zA-Z]+/);
      if (match) {
        textBuf += match[0];
        i += match[0].length;
        continue;
      }
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return nodes;
}

function renderNodes(nodes: MathNode[], keyPrefix = 'm'): React.ReactNode {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case 'text':
        return <React.Fragment key={key}>{node.value}</React.Fragment>;
      case 'frac':
        return (
          <span
            key={key}
            className="inline-flex flex-col items-center justify-center align-middle mx-1 leading-[1.05] text-center select-text"
            style={{ verticalAlign: 'middle' }}
          >
            <span className="border-b-[1.5px] border-current px-1 pb-[2px] text-[0.84em] font-medium whitespace-nowrap">
              {renderNodes(node.num, `${key}-n`)}
            </span>
            <span className="px-1 pt-[2px] text-[0.84em] font-medium whitespace-nowrap">
              {renderNodes(node.den, `${key}-d`)}
            </span>
          </span>
        );
      case 'sup':
        return (
          <sup
            key={key}
            className="text-[0.72em] leading-none font-semibold relative -top-[0.42em] ml-[0.5px] mr-[1px]"
          >
            {renderNodes(node.exp, `${key}-e`)}
          </sup>
        );
      case 'sub':
        return (
          <sub
            key={key}
            className="text-[0.72em] leading-none font-semibold relative top-[0.22em] ml-[0.5px]"
          >
            {renderNodes(node.sub, `${key}-s`)}
          </sub>
        );
      case 'sqrt':
        return (
          <span key={key} className="inline-flex items-baseline">
            <span className="mr-[1px]">√</span>
            <span className="border-t-[1.5px] border-current px-1 pt-[1px]">
              {renderNodes(node.inner, `${key}-r`)}
            </span>
          </span>
        );
      default:
        return null;
    }
  });
}

export const MathExpr: React.FC<{ expr: string; className?: string }> = ({ expr, className = '' }) => {
  const nodes = parseMathTokens(expr);
  return (
    <span className={`inline-flex flex-wrap items-center font-medium tracking-[0.01em] ${className}`}>
      {renderNodes(nodes)}
    </span>
  );
};

function splitRichMathSegments(text: string): Array<{ kind: 'text' | 'math'; value: string }> {
  const segments: Array<{ kind: 'text' | 'math'; value: string }> = [];
  let i = 0;
  let plainBuf = '';

  while (i < text.length) {
    // Handle escaped dollar signs outside math mode
    if (text[i] === '\\' && text[i + 1] === '$') {
      plainBuf += '$';
      i += 2;
      continue;
    }

    if (text[i] === '$') {
      // Find matching unescaped closing $
      let j = i + 1;
      let foundClose = false;
      while (j < text.length) {
        if (text[j] === '\\' && j + 1 < text.length) {
          j += 2;
          continue;
        }
        if (text[j] === '$') {
          foundClose = true;
          break;
        }
        j++;
      }

      if (foundClose && j > i + 1) {
        if (plainBuf.length > 0) {
          segments.push({ kind: 'text', value: plainBuf });
          plainBuf = '';
        }
        segments.push({ kind: 'math', value: text.slice(i + 1, j) });
        i = j + 1;
        continue;
      }
    }

    plainBuf += text[i];
    i++;
  }

  if (plainBuf.length > 0) {
    segments.push({ kind: 'text', value: plainBuf });
  }
  return segments;
}

/**
 * Renders prose containing inline $...$ math segments.
 * Properly preserves escaped \$ currency symbols inside or outside math segments,
 * and ensures every fraction is vertical and every exponent is a true superscript.
 */
export const RichMathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const segments = splitRichMathSegments(text);
  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (seg.kind === 'math') {
          return <MathExpr key={i} expr={seg.value} className="mx-0.5 text-inherit" />;
        }
        return <React.Fragment key={i}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
