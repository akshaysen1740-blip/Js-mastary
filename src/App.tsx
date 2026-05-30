import  { useState, useEffect } from 'react';
import './App.css';
import questionsData from './data/questions.json';

interface Question {
  "#": number;
  "Question Name": string;
  Topic: string;
  "Sub-Topic": string;
  Difficulty: string;
  Platform: string;
  "Problem No./Link": string;
  "Company Asked In": string;
  "Pattern Used": string;
  "Concepts Required": string;
  "Brute Force Approach": string;
  "Optimized Approach": string;
  "Time Complexity": string;
  "Space Complexity": string;
  Status: string;
}

const QUESTIONS = questionsData as Question[];

export default function App() {
  // State variables for filtering & sorting
  const [searchVal, setSearchVal] = useState('');
  const [topicFilter, setTopicFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [diffFilter, setDiffFilter] = useState('');
  const [sortCol, setSortCol] = useState<keyof Question | '#'>('#');
  const [sortDir, setSortDir] = useState<1 | -1>(1);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  // Compute total statistics
  const totalCount = QUESTIONS.length;
  const solvedCount = QUESTIONS.filter((q) => q.Status === 'Solved').length;
  const easyCount = QUESTIONS.filter((q) => q.Difficulty === 'Easy').length;
  const medCount = QUESTIONS.filter((q) => q.Difficulty === 'Medium').length;
  const hardCount = QUESTIONS.filter((q) => q.Difficulty === 'Hard').length;

  // Compute unique topics dynamically
  const topics = Array.from(
    new Set(QUESTIONS.map((q) => q.Topic.split('/')[0].trim()))
  ).sort();

  // Escape key handler for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedQuestion(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle header click for sorting
  const handleSort = (col: keyof Question | '#') => {
    if (sortCol === col) {
      setSortDir((prev) => (prev === 1 ? -1 : 1));
    } else {
      setSortCol(col);
      setSortDir(1);
    }
  };

  // Filter & Sort calculations
  const filteredQuestions = QUESTIONS.filter((q) => {
    if (diffFilter && q.Difficulty !== diffFilter) return false;
    if (topicFilter && !q.Topic.startsWith(topicFilter)) return false;
    if (statusFilter && q.Status !== statusFilter) return false;
    if (searchVal) {
      const s = searchVal.toLowerCase();
      return (
        q['Question Name'].toLowerCase().includes(s) ||
        q.Topic.toLowerCase().includes(s) ||
        (q['Company Asked In'] || '').toLowerCase().includes(s) ||
        (q['Pattern Used'] || '').toLowerCase().includes(s) ||
        (q['Sub-Topic'] || '').toLowerCase().includes(s) ||
        (q['Concepts Required'] || '').toLowerCase().includes(s)
      );
    }
    return true;
  }).sort((a, b) => {
    let av: string | number = a[sortCol as keyof Question] ?? '';
    let bv: string | number = b[sortCol as keyof Question] ?? '';

    if (sortCol === '#') {
      av = Number(av);
      bv = Number(bv);
    } else {
      av = String(av).toLowerCase();
      bv = String(bv).toLowerCase();
    }

    if (av < bv) return -sortDir;
    if (av > bv) return sortDir;
    return 0;
  });

  // Get status class helper
  const getStatusClass = (status: string) => {
    return `status-${status.replace(/\s+/g, '')}`;
  };

  // Render sort indicator helper
  const renderSortIndicator = (col: keyof Question | '#') => {
    if (sortCol !== col) return null;
    return sortDir === 1 ? ' ↑' : ' ↓';
  };

  // Render modal link helper
  const renderModalLink = (q: Question) => {
    const linkVal = q['Problem No./Link'] || '';
    if (!linkVal) return '–';

    if (linkVal.includes('lc.com') || linkVal.includes('leetcode')) {
      const url = linkVal.includes('http') ? linkVal : 'https://' + linkVal.replace(/.*lc\.com/, 'leetcode.com');
      return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="modal-link">
          {linkVal} ↗
        </a>
      );
    }
    return <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.78rem' }}>{linkVal}</span>;
  };

  return (
    <div className="App">
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            JS <span>Mastery</span> Hub
          </div>
          <div className="stats-bar">
            <div className="stat">
              <strong>{totalCount}</strong>Total
            </div>
            <div className="stat">
              <strong style={{ color: 'var(--easy)' }}>{solvedCount}</strong>Solved
            </div>
            <div className="stat">
              <strong style={{ color: 'var(--easy)' }}>{easyCount}</strong>Easy
            </div>
            <div className="stat">
              <strong style={{ color: 'var(--medium)' }}>{medCount}</strong>Medium
            </div>
            <div className="stat">
              <strong style={{ color: 'var(--hard)' }}>{hardCount}</strong>Hard
            </div>
          </div>
        </div>
      </header>

      {/* CONTROLS */}
      <div className="controls">
        <div className="controls-inner">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search questions, companies, patterns…"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
            />
          </div>
          <select value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
            <option value="">All Topics</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            <option value="Solved">✅ Solved</option>
            <option value="Not Attempted">⬜ Not Attempted</option>
          </select>
          <div className="filter-chips">
            <button
              className={`chip ${diffFilter === '' ? 'active' : ''}`}
              onClick={() => setDiffFilter('')}
            >
              All
            </button>
            <button
              className={`chip easy-chip ${diffFilter === 'Easy' ? 'active' : ''}`}
              onClick={() => setDiffFilter('Easy')}
            >
              🟢 Easy
            </button>
            <button
              className={`chip medium-chip ${diffFilter === 'Medium' ? 'active' : ''}`}
              onClick={() => setDiffFilter('Medium')}
            >
              🟡 Medium
            </button>
            <button
              className={`chip hard-chip ${diffFilter === 'Hard' ? 'active' : ''}`}
              onClick={() => setDiffFilter('Hard')}
            >
              🔴 Hard
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="main">
        <div className="results-info">
          Showing <span>{filteredQuestions.length}</span> of <span>{totalCount}</span> questions
        </div>

        {filteredQuestions.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th
                    className={sortCol === '#' ? 'sorted' : ''}
                    onClick={() => handleSort('#')}
                  >
                    #{renderSortIndicator('#')}
                  </th>
                  <th
                    className={sortCol === 'Question Name' ? 'sorted' : ''}
                    onClick={() => handleSort('Question Name')}
                  >
                    Question{renderSortIndicator('Question Name')}
                  </th>
                  <th
                    className={sortCol === 'Topic' ? 'sorted' : ''}
                    onClick={() => handleSort('Topic')}
                  >
                    Topic{renderSortIndicator('Topic')}
                  </th>
                  <th
                    className={sortCol === 'Sub-Topic' ? 'sorted' : ''}
                    onClick={() => handleSort('Sub-Topic')}
                  >
                    Sub-Topic{renderSortIndicator('Sub-Topic')}
                  </th>
                  <th
                    className={sortCol === 'Difficulty' ? 'sorted' : ''}
                    onClick={() => handleSort('Difficulty')}
                  >
                    Difficulty{renderSortIndicator('Difficulty')}
                  </th>
                  <th
                    className={sortCol === 'Status' ? 'sorted' : ''}
                    onClick={() => handleSort('Status')}
                  >
                    Status{renderSortIndicator('Status')}
                  </th>
                  <th
                    className={sortCol === 'Company Asked In' ? 'sorted' : ''}
                    onClick={() => handleSort('Company Asked In')}
                  >
                    Companies{renderSortIndicator('Company Asked In')}
                  </th>
                  <th
                    className={sortCol === 'Pattern Used' ? 'sorted' : ''}
                    onClick={() => handleSort('Pattern Used')}
                  >
                    Pattern{renderSortIndicator('Pattern Used')}
                  </th>
                  <th
                    className={sortCol === 'Time Complexity' ? 'sorted' : ''}
                    onClick={() => handleSort('Time Complexity')}
                  >
                    Time{renderSortIndicator('Time Complexity')}
                  </th>
                  <th
                    className={sortCol === 'Space Complexity' ? 'sorted' : ''}
                    onClick={() => handleSort('Space Complexity')}
                  >
                    Space{renderSortIndicator('Space Complexity')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((q) => (
                  <tr key={q['#']} onClick={() => setSelectedQuestion(q)}>
                    <td className="num">{q['#']}</td>
                    <td className="qname">{q['Question Name']}</td>
                    <td>
                      <span className="topic-badge">
                        {q.Topic.split('/')[0].trim()}
                      </span>
                    </td>
                    <td style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>
                      {q['Sub-Topic'] || '–'}
                    </td>
                    <td>
                      <span className={`diff-badge diff-${q.Difficulty}`}>
                        {q.Difficulty}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(q.Status)}`}>
                        <span className="status-dot" />
                        {q.Status}
                      </span>
                    </td>
                    <td className="companies">
                      {(q['Company Asked In'] || '–')
                        .split(',')
                        .slice(0, 3)
                        .join(', ')}
                    </td>
                    <td style={{ fontSize: '0.75rem', color: 'var(--muted)', maxWidth: '160px' }}>
                      {q['Pattern Used'] || '–'}
                    </td>
                    <td className="complexity">{q['Time Complexity'] || '–'}</td>
                    <td className="complexity">{q['Space Complexity'] || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty">
            <h3>No questions found</h3>
            <p>Try adjusting your filters or search query.</p>
          </div>
        )}
      </main>

      {/* DETAIL MODAL */}
      <div
        className={`modal-overlay ${selectedQuestion ? 'open' : ''}`}
        onClick={() => setSelectedQuestion(null)}
      >
        {selectedQuestion && (
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedQuestion(null)}>
              ✕
            </button>
            <div className="modal-num">Question #{selectedQuestion['#']}</div>
            <div className="modal-title">{selectedQuestion['Question Name']}</div>
            <div className="modal-badges">
              <span className={`diff-badge diff-${selectedQuestion.Difficulty}`}>
                {selectedQuestion.Difficulty}
              </span>
              <span className="topic-badge">{selectedQuestion.Topic}</span>
              <span className={`status-badge ${getStatusClass(selectedQuestion.Status)}`}>
                <span className="status-dot" />
                {selectedQuestion.Status}
              </span>
            </div>
            <div className="modal-grid">
              <div className="modal-field">
                <div className="modal-field-label">Platform / Link</div>
                <div className="modal-field-value">
                  {selectedQuestion.Platform || '–'} &nbsp; {renderModalLink(selectedQuestion)}
                </div>
              </div>
              <div className="modal-field">
                <div className="modal-field-label">Sub-Topic</div>
                <div className="modal-field-value">
                  {selectedQuestion['Sub-Topic'] || '–'}
                </div>
              </div>
              <div className="modal-field full">
                <div className="modal-field-label">Companies</div>
                <div className="modal-field-value">
                  {selectedQuestion['Company Asked In'] || '–'}
                </div>
              </div>
              <div className="modal-field">
                <div className="modal-field-label">Pattern Used</div>
                <div className="modal-field-value">
                  {selectedQuestion['Pattern Used'] || '–'}
                </div>
              </div>
              <div className="modal-field">
                <div className="modal-field-label">Concepts Required</div>
                <div className="modal-field-value">
                  {selectedQuestion['Concepts Required'] || '–'}
                </div>
              </div>
              <div className="modal-field">
                <div className="modal-field-label">Time Complexity</div>
                <div className="modal-field-value" style={{ color: 'var(--accent3)', fontFamily: 'Space Mono, monospace' }}>
                  {selectedQuestion['Time Complexity'] || '–'}
                </div>
              </div>
              <div className="modal-field">
                <div className="modal-field-label">Space Complexity</div>
                <div className="modal-field-value" style={{ color: 'var(--accent3)', fontFamily: 'Space Mono, monospace' }}>
                  {selectedQuestion['Space Complexity'] || '–'}
                </div>
              </div>
              <div className="modal-field full">
                <div className="modal-field-label">Brute Force Approach</div>
                <div className="modal-field-value">
                  {selectedQuestion['Brute Force Approach'] || '–'}
                </div>
              </div>
              <div className="modal-field full">
                <div className="modal-field-label">Optimized Approach</div>
                <div className="modal-field-value">
                  {selectedQuestion['Optimized Approach'] || '–'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
