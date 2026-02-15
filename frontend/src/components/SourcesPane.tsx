
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import type { Source } from '../api';

interface SourcesPaneProps {
    sources: Source[];
}

export function SourcesPane({ sources }: SourcesPaneProps) {
    if (!sources || sources.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-800/50 rounded-xl p-4 border border-white/5 h-full overflow-y-auto"
        >
            <div className="flex items-center gap-2 mb-4 text-emerald-400">
                <BookOpen size={18} />
                <h3 className="font-semibold text-sm uppercase tracking-wider">References</h3>
            </div>

            <div className="space-y-3">
                {sources.map((source, idx) => (
                    <div
                        key={idx}
                        className="group p-3 rounded-lg bg-slate-900/50 hover:bg-slate-800 transition-colors border border-transparent hover:border-emerald-500/30 cursor-default"
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                                Ref {idx + 1}
                            </span>
                            <span className="text-[10px] text-slate-500">
                                {(source.score * 100).toFixed(0)}% Match
                            </span>
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                            {source.content}
                        </p>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
