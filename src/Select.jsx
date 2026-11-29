import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocale } from './LocaleContext.js'
import { findOption, nextOption } from './selection.js'
import './controls.css'

// A select-only ARIA combobox. Focus stays on its trigger; the active option
// is exposed through aria-activedescendant, including keyboard/type-ahead use.
export function Select({ id, label, value, onChange, options, compact = false, disabled = false }) {
  const { locale, t } = useLocale()
  const generated = useId()
  const controlId = id || generated
  const listId = `${controlId}-list`
  const root = useRef(null)
  const trigger = useRef(null)
  const menu = useRef(null)
  const typing = useRef({ text: '', time: 0 })
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [position, setPosition] = useState({})
  const selected = options.findIndex((option) => option.value === value)
  const shown = options.map((option) => ({ ...option, label: t(option.label) }))

  function show(index = selected) {
    if (disabled) return
    const bounds = trigger.current.getBoundingClientRect()
    const below = window.innerHeight - bounds.bottom
    const above = bounds.top
    const upward = below < Math.min(options.length * 38 + 8, 180) && above > below
    const width = Math.max(bounds.width, compact ? 80 : 130)
    setPosition({
      left: Math.max(8, Math.min(bounds.left, window.innerWidth - width - 8)),
      width,
      maxHeight: Math.max(80, Math.min(288, (upward ? above : below) - 16)),
      ...(upward ? { bottom: window.innerHeight - bounds.top + 6 } : { top: bounds.bottom + 6 }),
    })
    setActive(index >= 0 && !options[index]?.disabled ? index : nextOption(options, -1, 1))
    setOpen(true)
  }

  function choose(index) {
    if (index < 0 || options[index]?.disabled) return
    onChange(options[index].value)
    setOpen(false)
    trigger.current.focus()
  }

  useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!root.current?.contains(event.target) && !menu.current?.contains(event.target))
        setOpen(false)
    }
    function viewportChanged(event) {
      if (!menu.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside, true)
    window.addEventListener('scroll', viewportChanged, true)
    window.addEventListener('resize', viewportChanged)
    return () => {
      document.removeEventListener('pointerdown', outside, true)
      window.removeEventListener('scroll', viewportChanged, true)
      window.removeEventListener('resize', viewportChanged)
    }
  }, [open])

  useEffect(() => {
    if (open)
      document.getElementById(`${controlId}-option-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, controlId, open])

  function keyDown(event) {
    const key = event.key
    if (key === 'Tab') {
      setOpen(false)
      return
    }
    if (key === 'Escape' && open) {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
      return
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      if (open) choose(active)
      else show()
      return
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
      event.preventDefault()
      const direction = key === 'ArrowUp' || key === 'End' ? -1 : 1
      const start = key === 'Home' ? -1 : key === 'End' ? 0 : open ? active : selected
      const next = nextOption(options, start, direction)
      if (open) setActive(next)
      else show(next)
      return
    }
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now()
      const text = (now - typing.current.time < 700 ? typing.current.text : '') + key
      typing.current = { text, time: now }
      const next = findOption(shown, text, locale)
      if (next >= 0) {
        event.preventDefault()
        if (open) setActive(next)
        else show(next)
      }
    }
  }

  return (
    <div className={`themed-select${compact ? ' compact' : ''}`} ref={root}>
      <button
        id={controlId}
        type="button"
        role="combobox"
        ref={trigger}
        className="themed-select-trigger"
        disabled={disabled}
        aria-label={t(label)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${controlId}-option-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={keyDown}
        onBlur={() => setOpen(false)}
      >
        <span>{shown[selected]?.label || t('Choose an option')}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      {open &&
        createPortal(
          <div
            ref={menu}
            id={listId}
            role="listbox"
            aria-label={t(label)}
            className="themed-select-menu"
            style={position}
          >
            {shown.map((option, index) => (
              <div
                id={`${controlId}-option-${index}`}
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                data-active={index === active || undefined}
                className="themed-select-option"
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => !option.disabled && setActive(index)}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                <span aria-hidden="true">{option.value === value ? '✓' : ''}</span>
              </div>
            ))}
          </div>,
          document.body,
        )}
    </div>
  )
}
