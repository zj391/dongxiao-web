'use client'
import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'dx_quote_cart'

export function useQuoteCart() {
  const [items, setItems] = useState([])
  const [panelOpen, setPanelOpen] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setItems(JSON.parse(stored))
    } catch {}
  }, [])

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {}
  }, [items])

  const addItem = useCallback((product, quantity = 1, colors = '', notes = '') => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) {
        return prev.map(i =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + quantity, colors, notes }
            : i
        )
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        code: product.code,
        category: product.category,
        quantity,
        colors,
        notes,
        fiber: product.fiber,
        weight: product.weight,
        lead: product.lead,
        moq: product.moq,
      }]
    })
    setPanelOpen(true)
  }, [])

  const removeItem = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [])

  const updateItem = useCallback((id, fields) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...fields } : i))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const isInCart = useCallback((id) => items.some(i => i.id === id), [items])

  return {
    items,
    count: items.length,
    panelOpen,
    setPanelOpen,
    addItem,
    removeItem,
    updateItem,
    clearCart,
    isInCart,
  }
}