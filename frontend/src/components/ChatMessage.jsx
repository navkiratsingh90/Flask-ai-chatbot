import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import s from './ChatMessage.module.css'
import "highlight.js/styles/github-dark.css"; // or any theme you like

function ChatMessage({ text }) {
  return (
    <div className={s.chatmessage}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default ChatMessage;

