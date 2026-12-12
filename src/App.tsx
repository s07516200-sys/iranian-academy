import { useState, type FormEvent } from 'react'
import './App.css'

type View = 'dashboard' | 'courses' | 'explore' | 'course' | 'quiz' | 'admin'
type Course = { id: number; title: string; category: string; letter: string; color: string; progress: number; lessonCount: number }

const initialCourses: Course[] = [
  { id: 1, title: 'تمرکز و یادگیری مؤثر', category: 'مهارت‌های یادگیری', letter: 'ذ', color: '#dce78b', progress: 68, lessonCount: 8 },
  { id: 2, title: 'هنر مدیریت زمان', category: 'رشد فردی', letter: 'س', color: '#e9caa8', progress: 35, lessonCount: 6 },
  { id: 3, title: 'ارتباط مؤثر در تیم', category: 'مهارت‌های نرم', letter: 'گ', color: '#cbdbe0', progress: 12, lessonCount: 10 },
]

const quizQuestions = [
  { question: 'کدام روش برای تقویت بازیابی حافظه مناسب‌تر است؟', answers: ['خواندن مکرر متن', 'بازیابی اطلاعات از حافظه', 'برجسته کردن همه سطرها'], correct: 1 },
  { question: 'هدف مناسب یک جلسه یادگیری چه ویژگی‌ای دارد؟', answers: ['بزرگ و نامشخص', 'کوچک و قابل سنجش', 'بدون زمان پایان'], correct: 1 },
]

function App() {
  const [view, setView] = useState<View>('dashboard')
  const [courses, setCourses] = useState(initialCourses)
  const [selectedCourse, setSelectedCourse] = useState<Course>(initialCourses[0])
  const [toast, setToast] = useState('')
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [newCourseTitle, setNewCourseTitle] = useState('')

  const navigate = (next: View) => setView(next)
  const openCourse = (course: Course) => { setSelectedCourse(course); navigate('course') }
  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 2400) }

  const startQuiz = () => {
    setQuizIndex(0); setSelectedAnswer(null); setScore(0); setQuizFinished(false); navigate('quiz')
  }

  const submitQuizAnswer = () => {
    if (selectedAnswer === null) return
    const nextScore = score + (selectedAnswer === quizQuestions[quizIndex].correct ? 1 : 0)
    setScore(nextScore)
    if (quizIndex === quizQuestions.length - 1) setQuizFinished(true)
    else { setQuizIndex((current) => current + 1); setSelectedAnswer(null) }
  }

  const addCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = newCourseTitle.trim()
    if (!title) return
    setCourses((current) => [...current, { id: Date.now(), title, category: 'دوره جدید', letter: title[0] || 'د', color: '#eedfba', progress: 0, lessonCount: 0 }])
    setNewCourseTitle('')
    showToast('دوره با موفقیت افزوده شد')
  }

  const courseCard = (course: Course) => (
    <button className="course-card" key={course.id} onClick={() => openCourse(course)}>
      <div className="course-cover" style={{ background: course.color }} aria-hidden="true">{course.letter}</div>
      <div className="course-body">
        <h3>{course.title}</h3>
        <div className="course-meta">{course.category} · {course.lessonCount} درس</div>
        <div className="progress-track" aria-label={`${course.progress} درصد تکمیل`}><div className="progress-fill" style={{ width: `${course.progress}%` }} /></div>
      </div>
    </button>
  )

  const navigationItems = [
    { id: 'dashboard' as View, icon: '⌂', label: 'داشبورد' },
    { id: 'courses' as View, icon: '▦', label: 'دوره‌های من' },
    { id: 'explore' as View, icon: '⌕', label: 'کاوش دوره‌ها' },
    { id: 'admin' as View, icon: '⚙', label: 'مدیریت دوره‌ها' },
  ]

  const dashboard = (
    <>
      <header className="topbar"><div><h1>سلام، نگار</h1><p>برای ادامه مسیر یادگیری امروز آماده‌ای؟</p></div><button className="icon-button" aria-label="اعلان‌ها">◌</button></header>
      <section className="hero">
        <article className="continue-card">
          <div><span className="eyebrow">ادامه یادگیری</span><h2>{selectedCourse.title}</h2></div>
          <div className="progress-row"><button className="primary-button" onClick={() => openCourse(selectedCourse)}>ادامه دوره</button><div className="progress-track"><div className="progress-fill" style={{ width: `${selectedCourse.progress}%` }} /></div><span>{selectedCourse.progress}%</span></div>
        </article>
        <article className="streak-card"><div className="streak-number"><strong>۷</strong><span>روز پیوسته</span></div><div className="week" aria-label="فعالیت هفت روز اخیر">{['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((day, index) => <span className={`day ${index < 6 ? 'done' : ''}`} key={day}>{day}</span>)}</div></article>
      </section>
      <section><div className="section-heading"><h2>دوره‌های در حال یادگیری</h2><button onClick={() => navigate('courses')}>مشاهده همه</button></div><div className="course-grid">{courses.slice(0, 3).map(courseCard)}</div></section>
    </>
  )

  const courseList = (explore = false) => (
    <><header className="topbar"><div><h1>{explore ? 'کاوش دوره‌ها' : 'دوره‌های من'}</h1><p>{explore ? 'موضوعی را انتخاب کن و یادگیری را شروع کن.' : 'ادامه بده؛ پیشرفت کوچک‌ها جمع می‌شود.'}</p></div></header>{courses.length ? <section className="course-grid">{courses.map(courseCard)}</section> : <div className="empty-state">هنوز دوره‌ای ثبت نشده است.</div>}</>
  )

  const courseView = (
    <><header className="topbar"><div><h1>{selectedCourse.title}</h1><p>{selectedCourse.category}</p></div></header><div className="lesson-layout">
      <article className="lesson-card"><div className="lesson-media" style={{ background: selectedCourse.color }} aria-label="تصویر درس">{selectedCourse.letter}</div><div className="lesson-content"><span className="eyebrow">درس اول</span><h2>چگونه توجه را مدیریت کنیم</h2><p>تمرکز یک مهارت قابل تمرین است. برای شروع، یک هدف کوچک و قابل اندازه‌گیری برای جلسه یادگیری انتخاب کنید و مانع‌های آشکار را از مسیرتان حذف کنید.</p><div className="lesson-actions"><button className="secondary-button" onClick={() => showToast('درس به‌عنوان تکمیل‌شده ثبت شد')}>علامت‌گذاری تکمیل‌شده</button><button className="primary-button" onClick={startQuiz}>شروع آزمون کوتاه</button></div></div></article>
      <aside className="lesson-index"><h3>فهرست درس‌ها</h3><div className="lesson-list">{['چگونه توجه را مدیریت کنیم', 'تکنیک جلسه‌های کوتاه', 'مرور فعال'].map((lesson, index) => <button className={`lesson-item ${index === 0 ? 'current' : ''}`} key={lesson}><span>{index + 1}</span><span>{lesson}</span></button>)}</div></aside>
    </div></>
  )

  const quizView = quizFinished ? (
    <section className="quiz-card"><span className="eyebrow">نتیجه آزمون</span><h1>{score} از {quizQuestions.length} پاسخ درست</h1><p>{score === quizQuestions.length ? 'عالی بود؛ مفاهیم کلیدی را یاد گرفتید.' : 'خوب است؛ یک مرور کوتاه می‌تواند نتیجه را بهتر کند.'}</p><button className="primary-button" onClick={() => navigate('course')}>بازگشت به دوره</button></section>
  ) : (
    <><header className="topbar"><div><h1>آزمون کوتاه</h1><p>سؤال {quizIndex + 1} از {quizQuestions.length}</p></div></header><section className="quiz-card"><h2>{quizQuestions[quizIndex].question}</h2><div className="answers">{quizQuestions[quizIndex].answers.map((answer, index) => <button className={`answer ${selectedAnswer === index ? 'selected' : ''}`} key={answer} onClick={() => setSelectedAnswer(index)}>{answer}</button>)}</div><div className="quiz-footer"><span>{quizIndex + 1} / {quizQuestions.length}</span><button className="primary-button" onClick={submitQuizAnswer} disabled={selectedAnswer === null}>ثبت پاسخ</button></div></section></>
  )

  const adminView = (
    <><header className="topbar"><div><h1>مدیریت دوره‌ها</h1><p>دوره‌های موجود را ببین و دوره جدید اضافه کن.</p></div></header><section className="admin-layout"><form className="admin-form" onSubmit={addCourse}><h2>دوره جدید</h2><label htmlFor="course-title">عنوان دوره</label><input id="course-title" value={newCourseTitle} onChange={(event) => setNewCourseTitle(event.target.value)} placeholder="مثلاً اصول مهارت حل مسئله" /><button className="primary-button" type="submit">افزودن دوره</button></form><div className="admin-list">{courses.map((course) => <button className="admin-row" key={course.id} onClick={() => openCourse(course)}><span className="admin-letter" style={{ background: course.color }}>{course.letter}</span><span><strong>{course.title}</strong><small>{course.lessonCount} درس</small></span><span aria-hidden="true">‹</span></button>)}</div></section></>
  )

  const content = { dashboard, courses: courseList(false), explore: courseList(true), course: courseView, quiz: quizView, admin: adminView }[view]

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="منوی اصلی"><button className="brand" onClick={() => navigate('dashboard')}><span className="brand-mark">م</span><span>آکادمی مسیر</span></button><nav className="nav">{navigationItems.map((item) => <button className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)} key={item.id}><span aria-hidden="true">{item.icon}</span><span>{item.label}</span></button>)}</nav><div className="profile-card"><div className="avatar">ن</div><div><strong>نگار احمدی</strong><small>یادگیرنده</small></div></div></aside>
      <main id="app" tabIndex={-1}>{content}</main>
      <nav className="mobile-nav" aria-label="منوی موبایل">{navigationItems.filter((item) => item.id !== 'admin').map((item) => <button className={view === item.id ? 'active' : ''} onClick={() => navigate(item.id)} key={item.id}><span aria-hidden="true">{item.icon}</span><small>{item.label}</small></button>)}</nav>
      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  )
}

export default App
