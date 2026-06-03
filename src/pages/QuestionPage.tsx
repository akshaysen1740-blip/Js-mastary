import { useState, useCallback, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Editor from '@monaco-editor/react'
import {
  ArrowLeft, Play, RotateCcw, Copy, CheckCheck,
  ChevronDown, ChevronUp, Lightbulb, Terminal,
  CheckCircle2, XCircle, Clock, BookOpen, Tag,
  AlertTriangle, Zap, Code2, FileText, FlaskConical
} from 'lucide-react'
import { questions, getDifficultyBg } from '../data/questions'


function renderMd(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')
}

type TabId = 'description' | 'examples' | 'testcases'
type ResultStatus = 'idle' | 'running' | 'done'

interface TestResult {
  input: string
  expected: string
  actual: string
  passed: boolean
  description: string
  time: number
}

function runTestCase(code: string, input: string, expected: string): TestResult {
  const start = performance.now()
  let actual = ''
  let passed = false
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(`
      ${code}
      return eval(${JSON.stringify(input)})
    `)
    const result = fn()
    actual = JSON.stringify(result)
    // Normalize comparison
    const normalizeJson = (s: string) => {
      try { return JSON.stringify(JSON.parse(s)) } catch { return s.trim() }
    }
    passed = normalizeJson(actual) === normalizeJson(expected)
  } catch (e: unknown) {
    actual = `Error: ${e instanceof Error ? e.message : String(e)}`
    passed = false
  }
  const time = performance.now() - start
  return { input, expected, actual, passed, description: '', time }
}

export default function QuestionPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const question = questions.find(q => q.slug === slug)

  const [activeTab, setActiveTab] = useState<TabId>('description')
  const [code, setCode] = useState(question?.starterCode || '')
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [resultStatus, setResultStatus] = useState<ResultStatus>('idle')
  const [copied, setCopied] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [consoleOutput, setConsoleOutput] = useState<string[]>([])
  const [_showConsole, setShowConsole] = useState(false)
  const editorRef = useRef<unknown>(null)

  if (!question) {
    return (
      <div className="min-h-screen bg-void flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">404</div>
          <p className="text-white/40 mb-6">Question not found</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm"
          >
            Back to home
          </button>
        </div>
      </div>
    )
  }

  const handleRun = useCallback(() => {
    setResultStatus('running')
    setShowConsole(true)

    const logs: string[] = []
    const originalLog = console.log
    console.log = (...args) => {
      logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '))
      originalLog(...args)
    }

    setTimeout(() => {
      const results = question.testCases.map(tc => {
        const r = runTestCase(code, tc.input, tc.expected)
        return { ...r, description: tc.description }
      })
      console.log = originalLog
      setConsoleOutput(logs)
      setTestResults(results)
      setResultStatus('done')
      setActiveTab('testcases')
    }, 600)
  }, [code, question.testCases])

  const handleReset = useCallback(() => {
    setCode(question.starterCode)
    setTestResults([])
    setResultStatus('idle')
    setConsoleOutput([])
  }, [question.starterCode])

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  const passedCount = testResults.filter(r => r.passed).length
  const allPassed = resultStatus === 'done' && passedCount === testResults.length

  // Adjacent questions
  const idx = questions.findIndex(q => q.slug === slug)
  const prev = idx > 0 ? questions[idx - 1] : null
  const next = idx < questions.length - 1 ? questions[idx + 1] : null

  return (
    <div className="min-h-screen bg-void flex flex-col">
      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      {/* Top Bar */}
      <header className="glass border-b border-border/50 z-40 flex-shrink-0">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 text-white/40 hover:text-white/80 transition-colors text-sm group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span className="hidden sm:block">Problems</span>
            </button>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <span className="font-mono text-white/25 text-xs">
                {String(question.id).padStart(3, '0')}.
              </span>
              <span className="font-semibold text-white/85 text-sm truncate max-w-[200px] sm:max-w-none">
                {question.title}
              </span>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${getDifficultyBg(question.difficulty)}`}>
                {question.difficulty}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {prev && (
              <button
                onClick={() => navigate(`/question/${prev.slug}`)}
                className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-border text-white/40 hover:text-white/70 text-xs transition-colors"
                title={prev.title}
              >
                ← Prev
              </button>
            )}
            {next && (
              <button
                onClick={() => navigate(`/question/${next.slug}`)}
                className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-border text-white/40 hover:text-white/70 text-xs transition-colors"
                title={next.title}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        {/* Left Panel — Problem Info */}
        <div className="w-full lg:w-[48%] xl:w-[45%] flex flex-col border-b lg:border-b-0 lg:border-r border-border/50 overflow-hidden" style={{ minHeight: '50vh', maxHeight: 'calc(100vh - 56px)' }}>
          {/* Tab Bar */}
          <div className="flex items-center gap-0 border-b border-border/50 px-4 flex-shrink-0 glass">
            {[
              { id: 'description' as TabId, label: 'Problem', icon: FileText },
              { id: 'examples' as TabId, label: 'Examples', icon: BookOpen },
              { id: 'testcases' as TabId, label: 'Test Cases', icon: FlaskConical },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-3.5 text-xs font-medium border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-purple-400 text-purple-300'
                    : 'border-transparent text-white/35 hover:text-white/60'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
                {tab.id === 'testcases' && resultStatus === 'done' && (
                  <span className={`ml-1 w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                    allPassed ? 'bg-emerald-400/20 text-emerald-400' : 'bg-rose-400/20 text-rose-400'
                  }`}>
                    {passedCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              {activeTab === 'description' && (
                <motion.div
                  key="desc"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getDifficultyBg(question.difficulty)}`}>
                      {question.difficulty}
                    </span>
                    <span className="text-xs text-cyan-400/70 bg-cyan-400/8 border border-cyan-400/15 px-2.5 py-1 rounded-full font-medium">
                      {question.category}
                    </span>
                    <span className="text-xs text-white/25 font-mono">
                      {question.acceptance}% acceptance
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {question.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/8 text-white/45 text-xs font-mono">
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <div className="prose-dark text-white/70 text-sm leading-relaxed">
                    {question.description.split('\n\n').map((para, i) => (
                      <p
                        key={i}
                        className="mb-4"
                        dangerouslySetInnerHTML={{ __html: renderMd(para) }}
                      />
                    ))}
                  </div>

                  {/* Constraints */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-white/40 text-xs font-semibold uppercase tracking-wider">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Constraints
                    </div>
                    <div className="space-y-1.5">
                      {question.constraints.map((c, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-white/55">
                          <span className="text-purple-400/50 mt-0.5 font-mono text-xs">•</span>
                          <span dangerouslySetInnerHTML={{ __html: renderMd(c) }} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hint */}
                  {question.solutionHint && (
                    <div className="border border-amber-400/20 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setShowHint(v => !v)}
                        className="flex items-center justify-between w-full px-4 py-3 text-amber-400/80 text-xs font-medium hover:bg-amber-400/5 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Lightbulb className="w-3.5 h-3.5" />
                          Hint
                        </div>
                        {showHint ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      <AnimatePresence>
                        {showHint && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-3 text-amber-300/60 text-sm border-t border-amber-400/10 pt-3">
                              {question.solutionHint}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'examples' && (
                <motion.div
                  key="examples"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {question.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-border/50 overflow-hidden glass-card">
                      <div className="px-4 py-2 border-b border-border/30 text-xs text-white/30 font-mono">
                        Example {i + 1}
                      </div>
                      <div className="p-4 space-y-3">
                        <div>
                          <span className="text-xs text-white/35 font-semibold uppercase tracking-wider block mb-1.5">Input</span>
                          <pre className="bg-void/50 rounded-lg p-3 text-xs font-mono text-purple-300/80 border border-border/30 overflow-x-auto whitespace-pre-wrap">{ex.input}</pre>
                        </div>
                        <div>
                          <span className="text-xs text-white/35 font-semibold uppercase tracking-wider block mb-1.5">Output</span>
                          <pre className="bg-void/50 rounded-lg p-3 text-xs font-mono text-emerald-300/80 border border-emerald-500/15 overflow-x-auto whitespace-pre-wrap">{ex.output}</pre>
                        </div>
                        {ex.explanation && (
                          <div>
                            <span className="text-xs text-white/35 font-semibold uppercase tracking-wider block mb-1.5">Explanation</span>
                            <p className="text-sm text-white/50 leading-relaxed">{ex.explanation}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'testcases' && (
                <motion.div
                  key="tests"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  {resultStatus === 'idle' && (
                    <div className="text-center py-16 text-white/25">
                      <FlaskConical className="w-10 h-10 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">Run your code to see test results</p>
                      <p className="text-xs mt-1 opacity-60">{question.testCases.length} test cases</p>
                    </div>
                  )}

                  {resultStatus === 'running' && (
                    <div className="text-center py-16">
                      <div className="w-10 h-10 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mx-auto mb-4" />
                      <p className="text-white/40 text-sm">Running test cases...</p>
                    </div>
                  )}

                  {resultStatus === 'done' && (
                    <>
                      {/* Summary */}
                      <div className={`rounded-xl p-4 border ${
                        allPassed
                          ? 'bg-emerald-400/8 border-emerald-400/20'
                          : 'bg-rose-400/8 border-rose-400/20'
                      }`}>
                        <div className="flex items-center gap-3">
                          {allPassed
                            ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            : <XCircle className="w-5 h-5 text-rose-400" />
                          }
                          <div>
                            <div className={`font-semibold text-sm ${allPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                              {allPassed ? '🎉 All tests passed!' : `${passedCount}/${testResults.length} tests passed`}
                            </div>
                            <div className="text-white/35 text-xs mt-0.5">
                              {allPassed ? 'Great work! Move to next question.' : 'Keep refining your solution.'}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Individual results */}
                      {testResults.map((result, i) => (
                        <div
                          key={i}
                          className={`rounded-xl border overflow-hidden ${
                            result.passed
                              ? 'border-emerald-500/20 bg-emerald-500/5'
                              : 'border-rose-500/20 bg-rose-500/5'
                          }`}
                        >
                          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
                            <div className="flex items-center gap-2">
                              {result.passed
                                ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                : <XCircle className="w-4 h-4 text-rose-400" />
                              }
                              <span className="text-xs font-medium text-white/70">
                                Case {i + 1}: {result.description}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-white/25 text-[10px] font-mono">
                              <Clock className="w-3 h-3" />
                              {result.time.toFixed(1)}ms
                            </div>
                          </div>
                          <div className="p-3 space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <div className="text-[10px] text-white/30 font-semibold uppercase tracking-wider mb-1">Expected</div>
                                <pre className="bg-void/50 rounded p-2 text-[11px] font-mono text-emerald-300/70 overflow-x-auto">{result.expected}</pre>
                              </div>
                              <div>
                                <div className="text-[10px] text-white/30 font-semibold uppercase tracking-wider mb-1">Got</div>
                                <pre className={`bg-void/50 rounded p-2 text-[11px] font-mono overflow-x-auto ${
                                  result.passed ? 'text-emerald-300/70' : 'text-rose-300/70'
                                }`}>{result.actual}</pre>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Console */}
                      {consoleOutput.length > 0 && (
                        <div className="rounded-xl border border-border/40 overflow-hidden">
                          <div className="flex items-center gap-2 px-4 py-2 bg-panel border-b border-border/30">
                            <Terminal className="w-3.5 h-3.5 text-white/30" />
                            <span className="text-xs text-white/30 font-mono">Console Output</span>
                          </div>
                          <div className="p-3 space-y-1">
                            {consoleOutput.map((log, i) => (
                              <div key={i} className="text-xs font-mono text-amber-300/70 bg-void/50 px-2 py-1 rounded">
                                {log}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Panel — Code Editor */}
        <div className="flex-1 flex flex-col min-h-[50vh]">
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50 glass flex-shrink-0">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-purple-400/70" />
              <span className="text-xs font-medium text-white/40 font-mono">JavaScript</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-border hover:border-white/20 text-white/40 hover:text-white/70 text-xs transition-all"
              >
                {copied ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-border hover:border-white/20 text-white/40 hover:text-white/70 text-xs transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                onClick={handleRun}
                disabled={resultStatus === 'running'}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/40 hover:bg-purple-500/30 text-purple-300 text-xs font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed glow-purple"
              >
                {resultStatus === 'running' ? (
                  <>
                    <div className="w-3 h-3 border border-purple-400/50 border-t-purple-400 rounded-full animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Run Code
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 overflow-hidden" style={{ minHeight: '300px' }}>
            <Editor
              height="100%"
              defaultLanguage="javascript"
              value={code}
              onChange={v => setCode(v || '')}
              onMount={editor => { editorRef.current = editor }}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontLigatures: true,
                lineHeight: 1.7,
                minimap: { enabled: false },
                scrollbar: { verticalScrollbarSize: 6, horizontalScrollbarSize: 6 },
                padding: { top: 16, bottom: 16 },
                lineNumbers: 'on',
                roundedSelection: true,
                cursorBlinking: 'smooth',
                cursorSmoothCaretAnimation: 'on',
                smoothScrolling: true,
                bracketPairColorization: { enabled: true },
                guides: { bracketPairs: true },
                renderLineHighlight: 'gutter',
                overviewRulerBorder: false,
                hideCursorInOverviewRuler: true,
                folding: true,
                wordWrap: 'on',
                tabSize: 2,
                automaticLayout: true,
              }}
            />
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between px-4 py-1.5 border-t border-border/30 bg-panel/50 flex-shrink-0">
            <div className="flex items-center gap-3">
              {resultStatus === 'done' && (
                <div className={`flex items-center gap-1.5 text-xs ${allPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {allPassed
                    ? <><CheckCircle2 className="w-3.5 h-3.5" /><span>{passedCount}/{testResults.length} passed</span></>
                    : <><XCircle className="w-3.5 h-3.5" /><span>{passedCount}/{testResults.length} passed</span></>
                  }
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 text-white/20 text-[10px] font-mono">
              <Zap className="w-3 h-3 text-purple-400/30" />
              <span>JS Mastery Hub</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
