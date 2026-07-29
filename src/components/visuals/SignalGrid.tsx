import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/* Canvas can't read CSS custom properties, so the two accents are mirrored
   here. Keep in sync with `--color-signal` / `--color-line` in index.css. */
const SIGNAL_RGB = '79, 209, 197'
const LINE_RGB = '47, 53, 59'

const SPACING = 78 // nominal grid pitch, px
const JITTER = 0.28 // fraction of SPACING each node may wander
const LINK_RADIUS = SPACING * 1.45 // max length of an edge
const HOP_MS = 130 // time for a pulse to travel one hop
const DECAY_MS = 900 // how long a node stays lit after arrival
const MAX_HOPS = 7 // pulses fade out this many hops from origin
const SPAWN_MS = 2200 // gap between new pulses
const MAX_PULSES = 3
const POINTER_RADIUS = 150 // cursor proximity halo

interface Node {
  x: number
  y: number
}

interface Pulse {
  start: number
  /** Hop count from this pulse's origin to every node. */
  distance: Int16Array
}

interface Graph {
  nodes: Node[]
  edges: Array<[number, number]>
  adjacency: number[][]
}

/** Lay out a jittered lattice and connect each node to its near neighbours. */
function buildGraph(width: number, height: number): Graph {
  const cols = Math.max(2, Math.ceil(width / SPACING) + 1)
  const rows = Math.max(2, Math.ceil(height / SPACING) + 1)

  const nodes: Node[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      nodes.push({
        x: col * SPACING + (Math.random() - 0.5) * SPACING * JITTER * 2,
        y: row * SPACING + (Math.random() - 0.5) * SPACING * JITTER * 2,
      })
    }
  }

  const edges: Array<[number, number]> = []
  const adjacency: number[][] = nodes.map(() => [])

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x
      const dy = nodes[i].y - nodes[j].y
      if (dx * dx + dy * dy <= LINK_RADIUS * LINK_RADIUS) {
        edges.push([i, j])
        adjacency[i].push(j)
        adjacency[j].push(i)
      }
    }
  }

  return { nodes, edges, adjacency }
}

/** Breadth-first hop counts from `origin`; -1 means unreachable. */
function hopDistances(adjacency: number[][], origin: number): Int16Array {
  const distance = new Int16Array(adjacency.length).fill(-1)
  distance[origin] = 0

  const queue = [origin]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    const next = distance[node] + 1
    if (next > MAX_HOPS) continue
    for (const neighbour of adjacency[node]) {
      if (distance[neighbour] === -1) {
        distance[neighbour] = next
        queue.push(neighbour)
      }
    }
  }
  return distance
}

/** How lit a node is, 0–1, from one pulse at time `now`. */
function pulseIntensity(pulse: Pulse, index: number, now: number): number {
  const hops = pulse.distance[index]
  if (hops < 0) return 0

  const age = now - pulse.start - hops * HOP_MS
  if (age < 0 || age > DECAY_MS) return 0

  // Fast attack, slow release — reads as a signal arriving, then settling.
  const envelope = age < 90 ? age / 90 : 1 - (age - 90) / (DECAY_MS - 90)
  const falloff = 1 - hops / (MAX_HOPS + 1)
  return Math.max(0, envelope) * falloff
}

/**
 * The page's signature visual: a network that periodically carries a signal
 * outward from a random node. It is the thesis of the company — a human
 * check propagating through a model — rather than ambient decoration.
 */
export function SignalGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas?.parentElement
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let graph: Graph = { nodes: [], edges: [], adjacency: [] }
    let pulses: Pulse[] = []
    let lastSpawn = 0
    let frame = 0
    let width = 0
    let height = 0
    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      graph = buildGraph(width, height)
      pulses = []
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      const { nodes, edges } = graph
      const intensities = new Float32Array(nodes.length)

      for (let i = 0; i < nodes.length; i++) {
        let total = 0
        for (const pulse of pulses) total += pulseIntensity(pulse, i, now)

        // Cursor proximity adds a steady, gentle lift.
        const dx = nodes[i].x - pointer.x
        const dy = nodes[i].y - pointer.y
        const proximity = Math.hypot(dx, dy)
        if (proximity < POINTER_RADIUS) {
          total += (1 - proximity / POINTER_RADIUS) * 0.55
        }

        intensities[i] = Math.min(1, total)
      }

      // Edges first, so nodes sit on top of their own connections.
      ctx.lineWidth = 1
      for (const [a, b] of edges) {
        const lit = Math.min(intensities[a], intensities[b])
        ctx.strokeStyle =
          lit > 0.01
            ? `rgba(${SIGNAL_RGB}, ${(0.05 + lit * 0.5).toFixed(3)})`
            : `rgba(${LINE_RGB}, 0.5)`
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.stroke()
      }

      for (let i = 0; i < nodes.length; i++) {
        const lit = intensities[i]
        const radius = 1.3 + lit * 2.2

        if (lit > 0.05) {
          ctx.fillStyle = `rgba(${SIGNAL_RGB}, ${(lit * 0.16).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(nodes[i].x, nodes[i].y, radius + 7 * lit, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle =
          lit > 0.01
            ? `rgba(${SIGNAL_RGB}, ${(0.25 + lit * 0.75).toFixed(3)})`
            : `rgba(${LINE_RGB}, 0.95)`
        ctx.beginPath()
        ctx.arc(nodes[i].x, nodes[i].y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      if (now - lastSpawn > SPAWN_MS && graph.nodes.length > 0) {
        lastSpawn = now
        const origin = Math.floor(Math.random() * graph.nodes.length)
        pulses.push({ start: now, distance: hopDistances(graph.adjacency, origin) })
        if (pulses.length > MAX_PULSES) pulses.shift()
      }

      // Retire pulses that have fully decayed across their whole reach.
      pulses = pulses.filter((p) => now - p.start < MAX_HOPS * HOP_MS + DECAY_MS)

      draw(now)
      frame = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }

    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    resize()

    const observer = new ResizeObserver(resize)
    observer.observe(container)

    if (reducedMotion) {
      // One static frame: the network is present, nothing moves.
      draw(0)
    } else {
      frame = requestAnimationFrame(tick)
      container.addEventListener('pointermove', onPointerMove)
      container.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}
