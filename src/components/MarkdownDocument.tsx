import type { ComponentPropsWithoutRef } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

type CodeProps = ComponentPropsWithoutRef<'code'> & {
  inline?: boolean;
};

interface MarkdownDocumentProps {
  markdown: string;
  className?: string;
}

const components: Components = {
  a: ({ ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
  table: ({ children }) => (
    <div className="not-prose my-8 overflow-x-auto rounded-[1.35rem] border border-border/70">
      <table className="min-w-full overflow-hidden">{children}</table>
    </div>
  ),
  code: (({ inline, className, children, ...props }: CodeProps) => {
    if (inline) {
      return (
        <code className="inline-code" {...props}>
          {children}
        </code>
      );
    }

    const languageMatch = /language-([\w-]+)/.exec(className ?? '');
    const language = languageMatch?.[1];
    const content = String(children).replace(/\n$/, '');

    return (
      <div className="code-block not-prose">
        {language ? (
          <div className="code-block__header">
            <span className="code-block__badge">
              {language}
            </span>
          </div>
        ) : null}
        <pre className="code-block__pre">
          <code className="code-block__code" {...props}>
            {content}
          </code>
        </pre>
      </div>
    );
  }) as Components['code'],
  pre: ({ children }) => <>{children}</>,
};

export function MarkdownDocument({ markdown, className = '' }: MarkdownDocumentProps) {
  return (
    <article className={`markdown-body prose prose-lg max-w-none text-paper-ink ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
