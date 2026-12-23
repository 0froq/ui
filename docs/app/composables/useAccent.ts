const KEY = 'ui-accent'
const HEX = /^#[0-9a-f]{6}$/i

function paint(color: string | null): void {
  const existing = document.getElementById('ui-accent')
  if (!color) {
    existing?.remove()
    return
  }
  const style = existing ?? document.createElement('style')
  style.id = 'ui-accent'
  // `.ui` sets `--ui-accent` itself, so the override has to land on that scope.
  style.textContent = `.ui{--ui-accent:${color} !important}`
  if (!existing) document.head.append(style)
}

function readInk(): string {
  const scope = document.querySelector('.ui')
  if (!scope) return '#1a1917'
  const probe = document.createElement('span')
  probe.style.color = 'var(--ui-fg)'
  scope.append(probe)
  const rgb = getComputedStyle(probe).color
  probe.remove()
  const channels = rgb.match(/\d+/g)
  if (!channels || channels.length < 3) return '#1a1917'
  return `#${channels
    .slice(0, 3)
    .map(channel => Number(channel).toString(16).padStart(2, '0'))
    .join('')}`
}

/** Accent override. Unset, `--ui-accent` follows `--ui-fg`. */
export function useAccent(): {
  color: Ref<string>
  custom: Ref<boolean>
  ready: Ref<boolean>
  set: (value: string) => void
  reset: () => void
} {
  const color = useState('accent', () => '#1a1917')
  const custom = useState('accent-custom', () => false)
  const ready = useState('accent-ready', () => false)
  const hooked = useState('accent-hooked', () => false)
  const { theme } = useTheme()

  function sync(): void {
    const stored = localStorage.getItem(KEY)
    if (stored && HEX.test(stored)) {
      custom.value = true
      color.value = stored.toLowerCase()
      paint(color.value)
      return
    }
    custom.value = false
    paint(null)
    color.value = readInk()
  }

  if (import.meta.client && !hooked.value) {
    hooked.value = true
    onMounted(() => {
      sync()
      ready.value = true
    })
    watch(theme, () => {
      if (!custom.value) color.value = readInk()
    })
  }

  function set(value: string): void {
    if (!HEX.test(value)) return
    custom.value = true
    color.value = value.toLowerCase()
    paint(color.value)
    localStorage.setItem(KEY, color.value)
  }

  function reset(): void {
    localStorage.removeItem(KEY)
    custom.value = false
    paint(null)
    color.value = readInk()
  }

  return { color, custom, ready, set, reset }
}
