import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

interface MessageBubbleProps {
    content: string;
    isUser: boolean;
}

export function MessageBubble({ content, isUser }: MessageBubbleProps) {
    // Function to parse Markdown links [text](url)
    const formatMessage = (text: string) => {
        const parts = [];
        let lastIndex = 0;
        const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
        let match;

        while ((match = regex.exec(text)) !== null) {
            // Add text before the link
            if (match.index > lastIndex) {
                parts.push(text.substring(lastIndex, match.index));
            }

            // Add the link
            parts.push(
                <a
                    key={match.index}
                    href={match[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800 font-medium"
                >
                    {match[1]}
                </a>
            );

            lastIndex = regex.lastIndex;
        }

        // Add remaining text
        if (lastIndex < text.length) {
            parts.push(text.substring(lastIndex));
        }

        return parts.length > 0 ? parts : text;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={twMerge(
                "flex w-full mb-4",
                isUser ? "justify-end" : "justify-start"
            )}
        >
            <div className={twMerge(
                "flex max-w-[85%] items-start gap-2",
                isUser ? "flex-row-reverse" : "flex-row"
            )}>
                {/* Bubble */}
                <div className={twMerge(
                    "px-5 py-3 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap",
                    isUser
                        ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-br-none"
                        : "bg-white text-slate-800 rounded-bl-none border border-slate-100/50 shadow-md"
                )}>
                    {isUser ? content : formatMessage(content)}
                </div>
            </div>
        </motion.div>
    );
}
