import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error(error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900">Что-то пошло не так</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-500">Обновите страницу. Если ошибка повторяется — позвоните нам: 0707 120 198.</p>
        <button onClick={() => window.location.reload()} className="btn-gold mt-6">
          Обновить страницу
        </button>
      </div>
    )
  }
}
