// ChatMessage.jsx
import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import s from "./ChatMessage.module.css";
import "highlight.js/styles/github-dark.css"; // theme for syntax highlighting
import { FaRegCopy } from "react-icons/fa";

function ChatMessage({ text }) {
  const CodeBlock = ({ node, inline, className, children, ...props }) => {
    const [copied, setCopied] = useState(false);
    const match = /language-(\w+)/.exec(className || "");

    const handleCopy = () => {
      navigator.clipboard.writeText(String(children).trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (!inline && match) {
      return (
        <div className={s.codeBlockWrapper}>
          <pre className={className} {...props}>
            <code>{children}</code>
          </pre>
          <button onClick={handleCopy} className={s.copyButton}>
          <FaRegCopy />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  };

  return (
    <div className={s.chatmessage}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          code: CodeBlock,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default ChatMessage;
