import { useState, useMemo, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Zap, Code2, Target, Filter,
  ChevronRight, Star, TrendingUp, BookOpen, Terminal, X
} from 'lucide-react'
import { questions, getDifficultyBg, categories } from '../data/questions'
import type { Difficulty, Category } from '../data/questions'

const DIFFICULTY_OPTIONS: Difficulty[] = ['Easy', 'Medium', 'Hard']

const stats = [
  { label: 'Questions', value: '200+', icon: BookOpen, color: 'purple' },
  { label: 'Categories', value: '10', icon: Target, color: 'cyan' },
  { label: 'Difficulty Levels', value: '3', icon: TrendingUp, color: 'emerald' },
  { label: 'Code Examples', value: '500+', icon: Terminal, color: 'amber' },
]

function renderMd(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>')
}

export default function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const filtered = useMemo(() => {
    return questions.filter(q => {
      const matchSearch = !search ||
        q.title.toLowerCase().includes(search.toLowerCase()) ||
        q.tags.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
        q.category.toLowerCase().includes(search.toLowerCase())
      const matchDiff = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty
      const matchCat = selectedCategory === 'All' || q.category === selectedCategory
      return matchSearch && matchDiff && matchCat
    })
  }, [search, selectedDifficulty, selectedCategory])

  const counts = useMemo(() => ({
    Easy: questions.filter(q => q.difficulty === 'Easy').length,
    Medium: questions.filter(q => q.difficulty === 'Medium').length,
    Hard: questions.filter(q => q.difficulty === 'Hard').length,
  }), [])

  return (
    <div className="min-h-screen bg-void animated-bg grid-pattern relative overflow-x-hidden">
      <div className="scan-line" />

      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-cyan-500/6 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center glow-purple">
              <Zap className="w-4 h-4 text-purple-400" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              <span className="text-gradient">JS</span>
              <span className="text-white/90"> Mastery</span>
            </span>
            <span className="hidden sm:block text-white/20 text-sm font-mono ml-2">// 200 questions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-white/30 font-mono">
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-panel text-white/40">⌘</kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-panel text-white/40">K</kbd>
              <span>to search</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">{questions.length} loaded</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-8">
            <Star className="w-3.5 h-3.5" />
            <span>JavaScript Interview Mastery</span>
            <span className="w-1 h-1 rounded-full bg-purple-400/50" />
            <span className="text-purple-400/70 font-mono text-xs">v2.0</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 leading-none">
            <span className="text-white">Master</span>{' '}
            <span className="text-gradient glow-text-purple">JavaScript</span>
            <br />
            <span className="text-white/60 text-4xl sm:text-5xl md:text-6xl font-semibold">Interview Questions</span>
          </h1>

          <p className="text-white/40 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            A curated collection of 200+ JavaScript problems with detailed explanations,
            test cases, and an integrated code editor — built for engineers who want to level up.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="glass-card rounded-xl p-4 gradient-border"
              >
                <div className={`text-2xl font-display font-bold text-gradient mb-1`}>{stat.value}</div>
                <div className="text-white/40 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto space-y-4"
        >
          {/* Search Bar */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-2xl bg-purple-500/5 blur-xl group-focus-within:bg-purple-500/10 transition-all duration-500" />
            <div className="relative glass-card rounded-2xl gradient-border overflow-hidden">
              <div className="flex items-center px-5 py-4 gap-4">
                <Search className="w-5 h-5 text-purple-400/70 flex-shrink-0" />
                <input
                  ref={searchRef}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search questions, topics, tags..."
                  className="flex-1 bg-transparent text-white placeholder-white/25 outline-none text-base font-sans"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="text-white/30 hover:text-white/70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <div className="hidden sm:flex items-center gap-1 text-xs text-white/20 font-mono">
                  <span>{filtered.length}</span>
                  <span>results</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Row */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-1.5 text-white/30">
              <Filter className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Filters:</span>
            </div>

            {/* Difficulty */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['All', ...DIFFICULTY_OPTIONS] as const).map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 ${
                    selectedDifficulty === d
                      ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-purple-500/30 hover:text-white/70'
                  }`}
                >
                  {d}
                  {d !== 'All' && (
                    <span className="ml-1 opacity-60">
                      ({counts[d]})
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-4 bg-white/10" />

            {/* Category */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['All', ...categories] as const).slice(0, 6).map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c as Category | 'All')}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-200 ${
                    selectedCategory === c
                      ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-cyan-500/30 hover:text-white/70'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Question List */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Code2 className="w-4 h-4 text-purple-400" />
            <span className="text-white/60 text-sm">
              <span className="text-white font-semibold">{filtered.length}</span> questions
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-xs text-white/25 font-mono">sorted by difficulty</span>
          </div>
        </div>

        {/* Table Header */}
        <div className="hidden sm:grid grid-cols-[3rem_1fr_8rem_8rem_7rem_5rem] gap-4 px-5 py-3 text-xs font-semibold text-white/25 uppercase tracking-widest border-b border-border/50 mb-2">
          <span>#</span>
          <span>Title</span>
          <span>Category</span>
          <span>Tags</span>
          <span>Difficulty</span>
          <span>Acceptance</span>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24 text-white/30"
            >
              <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No questions found</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
            </motion.div>
          ) : (
            filtered.map((q, i) => (
              <motion.div
                key={q.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ delay: Math.min(i * 0.02, 0.3) }}
                onClick={() => navigate(`/question/${q.slug}`)}
                onMouseEnter={() => setHoveredId(q.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative cursor-pointer"
              >
                {/* Hover glow */}
                {hoveredId === q.id && (
                  <motion.div
                    layoutId="hover-glow"
                    className="absolute inset-0 rounded-xl bg-purple-500/5 border border-purple-500/15"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}

                <div className="relative grid grid-cols-1 sm:grid-cols-[3rem_1fr_8rem_8rem_7rem_5rem] gap-4 px-5 py-4 items-center">
                  {/* ID */}
                  <span className="hidden sm:block font-mono text-sm text-white/20 group-hover:text-purple-400/50 transition-colors">
                    {String(q.id).padStart(3, '0')}
                  </span>

                  {/* Title */}
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-white/85 group-hover:text-white transition-colors text-sm sm:text-base">
                          {q.title}
                        </span>
                        <span className={`sm:hidden inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getDifficultyBg(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <p
                        className="text-white/30 text-xs mt-0.5 line-clamp-1 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: renderMd(q.description.split('\n')[0]) }}
                      />
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/15 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-0.5" />
                  </div>

                  {/* Category */}
                  <span className="hidden sm:block text-xs text-cyan-400/60 font-medium">{q.category}</span>

                  {/* Tags */}
                  <div className="hidden sm:flex flex-wrap gap-1">
                    {q.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 rounded bg-white/5 text-white/35 text-[10px] font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Difficulty */}
                  <div className="hidden sm:block">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getDifficultyBg(q.difficulty)}`}>
                      {q.difficulty}
                    </span>
                  </div>

                  {/* Acceptance */}
                  <div className="hidden sm:flex items-center gap-2">
                    <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                        style={{ width: `${q.acceptance}%` }}
                      />
                    </div>
                    <span className="text-xs text-white/30 font-mono w-8">{q.acceptance}%</span>
                  </div>
                </div>

                {/* Bottom border */}
                <div className="h-px bg-border/40 mx-5" />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8 text-center">
        <div className="flex items-center justify-center gap-2 text-white/20 text-sm">
          <Zap className="w-3.5 h-3.5 text-purple-400/50" />
          <span>JS Mastery Hub</span>
          <span className="text-white/10">—</span>
          <span className="font-mono text-xs">200 questions · Dark Side Edition</span>
        </div>
      </footer>
    </div>
  )
}
