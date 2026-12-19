import React from "react";

// Word counts control the editorial line breaks, while the copy stays in content.js.
export function quoteLines(text, counts) {
  const words = text.trim().split(/\s+/);
  const lines = counts.map((count) => words.splice(0, count).join(" "));
  if (words.length) lines.push(words.join(" "));
  return lines.filter(Boolean);
}
export function TurningQuote({ text }) {
  return quoteLines(text, [4, 2, 2, 3, 2]).map((line, i) => (
    <span key={i}>
      {line
        .split(/(\balways\b)/i)
        .map((part, j) =>
          /^always$/i.test(part) ? <em key={j}>{part}</em> : part,
        )}
    </span>
  ));
}
export function ChoiceQuote({ text, poster = false }) {
  const lines = quoteLines(text, poster ? [2, 2, 1, 2] : [3, 2, 2]);
  return lines.map((line, i) =>
    i === lines.length - 1 ? (
      <strong key={i}>{line}</strong>
    ) : (
      <React.Fragment key={i}>
        {line}
        <br />
      </React.Fragment>
    ),
  );
}
export function ResponsibilityQuote({ text }) {
  return `“${text}”`
    .split(/(but you don't,|because of you\.”)/i)
    .map((part, i) =>
      /^but you don't,$/i.test(part) ? (
        <em key={i}>{part}</em>
      ) : /^because of you/i.test(part) ? (
        <strong key={i}>{part}</strong>
      ) : (
        part
      ),
    );
}
export function ClosingQuote({ text }) {
  return text
    .split(/(\blove\b|\bbelieve\b|\bchoose\b|\bbecome\b)/i)
    .map((part, i) =>
      /^(love|believe|choose|become)$/i.test(part) ? (
        <em key={i}>{part}</em>
      ) : (
        part
      ),
    );
}
