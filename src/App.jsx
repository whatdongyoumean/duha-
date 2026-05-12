import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'duha-collection-todos'

const defaultTodos = [
  { id: 1, text: 'Duha 이미지 갤러리 확인하기', done: true },
  { id: 2, text: 'GitHub repository 만들기', done: false },
  { id: 3, text: 'Vercel에서 배포 연결하기', done: false },
]

const collectionImages = [
  {
    id: 'collection',
    title: 'Duha! Collection',
    description: 'Hello, Study Time, Good Night 등 Duha의 다양한 순간들을 모은 메인 컬렉션 이미지',
    src: '/images/duha-collection.png',
  },
  {
    id: 'mascot-guide',
    title: 'Duha! Mascot Guide',
    description: '공식 마스코트 소개, 컬러 팔레트, 3D view, 굿즈 mockup을 담은 가이드 이미지',
    src: '/images/duha-mascot-guide.png',
  },
]

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY)
    return savedTodos ? JSON.parse(savedTodos) : defaultTodos
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.done)
    if (filter === 'done') return todos.filter((todo) => todo.done)
    return todos
  }, [filter, todos])

  const completedCount = todos.filter((todo) => todo.done).length
  const progress = todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100)

  const addTodo = (event) => {
    event.preventDefault()
    const text = input.trim()

    if (!text) return

    setTodos((prevTodos) => [
      { id: Date.now(), text, done: false },
      ...prevTodos,
    ])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  const clearDone = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.done))
  }

  return (
    <main className="page-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow">React Todo + Image Gallery</p>
          <h1>Duha! Collection</h1>
          <p className="hero-copy">
            귀여운 Duha 이미지들을 웹에서 바로 보고, 배포 준비 할 일도 함께 관리하는
            작은 React 앱입니다.
          </p>
          <div className="hero-actions">
            <a href="#gallery" className="primary-link">이미지 보러가기</a>
            <a href="#todos" className="secondary-link">Todo 관리하기</a>
          </div>
        </div>
        <div className="hero-badge" aria-label="todo completion progress">
          <span>{progress}%</span>
          <small>deploy ready</small>
        </div>
      </section>

      <section id="gallery" className="section-card">
        <div className="section-heading">
          <p className="eyebrow">Gallery</p>
          <h2>이미지 컬렉션</h2>
          <p>카드를 클릭하면 이미지를 크게 볼 수 있어요.</p>
        </div>

        <div className="gallery-grid">
          {collectionImages.map((image) => (
            <button
              className="image-card"
              key={image.id}
              onClick={() => setSelectedImage(image)}
              type="button"
            >
              <img src={image.src} alt={image.title} />
              <span>{image.title}</span>
              <small>{image.description}</small>
            </button>
          ))}
        </div>
      </section>

      <section id="todos" className="todo-card">
        <div className="section-heading">
          <p className="eyebrow">Todo</p>
          <h2>배포 체크리스트</h2>
          <p>
            {todos.length}개 중 {completedCount}개 완료 · 진행률 {progress}%
          </p>
        </div>

        <div className="progress-track" aria-label={`진행률 ${progress}%`}>
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="예: README 작성하기"
            aria-label="새 todo 입력"
          />
          <button type="submit">추가</button>
        </form>

        <div className="filters" aria-label="todo 필터">
          {['all', 'active', 'done'].map((filterName) => (
            <button
              className={filter === filterName ? 'active' : ''}
              key={filterName}
              onClick={() => setFilter(filterName)}
              type="button"
            >
              {filterName === 'all' ? '전체' : filterName === 'active' ? '진행중' : '완료'}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : ''}>
              <label>
                <input
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  type="checkbox"
                />
                <span>{todo.text}</span>
              </label>
              <button onClick={() => deleteTodo(todo.id)} type="button" aria-label={`${todo.text} 삭제`}>
                삭제
              </button>
            </li>
          ))}
        </ul>

        {filteredTodos.length === 0 && (
          <p className="empty-state">표시할 todo가 없습니다.</p>
        )}

        <button className="clear-button" onClick={clearDone} type="button">
          완료 항목 지우기
        </button>
      </section>

      <footer>
        <strong>Duha!</strong>
        <span>Together, we DuAi!</span>
      </footer>

      {selectedImage && (
        <div className="modal-backdrop" onClick={() => setSelectedImage(null)} role="presentation">
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)} type="button">
              닫기
            </button>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
