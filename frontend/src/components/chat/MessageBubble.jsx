import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-indigo-600 text-white whitespace-pre-wrap">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-white border border-slate-200 text-slate-800 shadow-2xs overflow-x-auto">
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{
            p({ children }) {
              return <p className="mb-2.5 last:mb-0">{children}</p>;
            },
            ul({ children }) {
              return <ul className="list-disc pl-5 mb-2.5 space-y-1">{children}</ul>;
            },
            ol({ children }) {
              return <ol className="list-decimal pl-5 mb-2.5 space-y-1">{children}</ol>;
            },
            h1({ children }) {
              return <h1 className="text-base font-bold text-slate-900 mt-3 mb-1.5">{children}</h1>;
            },
            h2({ children }) {
              return <h2 className="text-sm font-bold text-slate-900 mt-3 mb-1.5">{children}</h2>;
            },
            h3({ children }) {
              return <h3 className="text-sm font-semibold text-slate-900 mt-2.5 mb-1">{children}</h3>;
            },
            table({ children }) {
              return (
                <div className="overflow-x-auto my-3 border border-slate-200 rounded-lg">
                  <table className="min-w-full text-left text-xs border-collapse">
                    {children}
                  </table>
                </div>
              );
            },
            th({ children }) {
              return (
                <th className="bg-slate-100 font-semibold text-slate-700 px-3 py-2 border-b border-slate-200">
                  {children}
                </th>
              );
            },
            td({ children }) {
              return (
                <td className="px-3 py-2 border-b border-slate-100 text-slate-700">
                  {children}
                </td>
              );
            },
            code({ inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              const codeText = String(children).replace(/\n$/, '');

              if (!inline && match) {
                return (
                  <div className="my-3 rounded-lg overflow-hidden text-xs">
                    <div className="bg-slate-800 text-slate-300 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider">
                      {match[1]}
                    </div>
                    <SyntaxHighlighter
                      style={oneDark}
                      language={match[1]}
                      PreTag="div"
                      customStyle={{ margin: 0, borderRadius: 0, fontSize: '0.78rem' }}
                      {...props}
                    >
                      {codeText}
                    </SyntaxHighlighter>
                  </div>
                );
              }

              return (
                <code
                  className="bg-slate-100 text-indigo-700 px-1.5 py-0.5 rounded font-mono text-[0.82em]"
                  {...props}
                >
                  {children}
                </code>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}