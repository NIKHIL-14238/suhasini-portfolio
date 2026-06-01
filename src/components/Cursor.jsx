import { useCursor } from '../hooks/useCursor'

export default function Cursor() {
  const { dotRef, ringRef, hovering } = useCursor()
  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${hovering ? 'hovering' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  )
}
