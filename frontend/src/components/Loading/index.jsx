import React from 'react'
import './styles.css'

export const Loading = ({ message = 'Cargando...', visible = true }) => {
  if (!visible) return null

  return (
    <div className="loading-overlay" role="status" aria-live="polite">
      <div className="loading-content">
        <div className="loading-spinner" />
        <div className="loading-message">{message}</div>
      </div>
    </div>
  )
}

export default Loading
