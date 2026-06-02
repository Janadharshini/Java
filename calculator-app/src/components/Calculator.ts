export function createCalculator(): HTMLElement {
  const container = document.createElement('div')
  container.className = 'calculator'

  // header
  const header = document.createElement('div')
  header.className = 'header'
  const logo = document.createElement('div')
  logo.className = 'logo'
  logo.textContent = 'C'
  const title = document.createElement('div')
  title.className = 'title'
  title.textContent = 'Aurora Calculator'
  header.appendChild(logo)
  header.appendChild(title)

  // remove header delete; will add 'Back' into grid
  container.appendChild(header)

  // small label above display (shows pending function)
  const displayLabel = document.createElement('div')
  displayLabel.className = 'displayLabel'
  displayLabel.textContent = ''
  container.appendChild(displayLabel)

  const display = document.createElement('input')
  display.className = 'display'
  display.value = '0'
  display.readOnly = true
  container.appendChild(display)

  // scientific layout rows (left-to-right)
  // 4-column scientific layout (top-to-bottom, left-to-right)
  const buttons = [
    'sin','cos','tan','ln',
    'sqrt','^','%','Back',
    '7','8','9','/',
    '4','5','6','*',
    '1','2','3','-',
    '0','.','=','+'
  ]

  const grid = document.createElement('div')
  grid.className = 'grid'

  let current = ''

  function flashDisplay() {
    display.classList.add('flash')
    setTimeout(() => display.classList.remove('flash'), 200)
  }

  function updateDisplay(v: string) {
    display.value = v
  }

  function handlePress(val: string) {
    if (val === 'Back') {
      if (current.length > 0) {
        current = current.slice(0, -1)
        updateDisplay(current === '' ? '0' : current)
        flashDisplay()
      }
      return
    }
    if (val === '=') {
      try {
        // allow digits, letters (for Math), operators and parentheses
        if (!/^[0-9+\-*/.() ,A-Za-z%^]+$/.test(current)) {
          updateDisplay('Error')
          current = ''
          flashDisplay()
          return
        }
        // transform '^' to '**' for exponentiation
        let expr = current.replace(/\^/g, '**')
        // evaluate safely (limited to allowed chars above)
        // eslint-disable-next-line no-new-func
        const result = Function(`"use strict"; return (${expr})`)()
        updateDisplay(String(result))
        current = String(result)
        flashDisplay()
      } catch (e) {
        updateDisplay('Error')
        current = ''
        flashDisplay()
      }
      return
    }

    if (val === 'C') {
      current = ''
      updateDisplay('0')
      flashDisplay()
      return
    }

    // functions and constants mapping
  if (val === 'pi') { current = current + 'Math.PI'; updateDisplay(current); return }
  if (val === 'e') { current = current + 'Math.E'; updateDisplay(current); return }
    if (val === 'sin') { current = current + 'Math.sin('; updateDisplay(current); return }
    if (val === 'cos') { current = current + 'Math.cos('; updateDisplay(current); return }
    if (val === 'tan') { current = current + 'Math.tan('; updateDisplay(current); return }
    if (val === 'ln') { current = current + 'Math.log('; updateDisplay(current); return }
    if (val === 'log') { current = current + 'Math.log10('; updateDisplay(current); return }
    if (val === 'sqrt') { current = current + 'Math.sqrt('; updateDisplay(current); return }
    if (val === '%') { current = current + '%'; updateDisplay(current); return }

    current = current === '' && /[0-9]/.test(val) ? val : current + val
    updateDisplay(current)
  }

  buttons.forEach((b) => {
    const btn = document.createElement('button')
    btn.textContent = b
    btn.className = 'btn'
    // special classes
    if (/[+\-*/^%]/.test(b)) btn.classList.add('operator')
    if (b === '=') btn.classList.add('equals')
    if (b === '0') btn.classList.add('zero')
    if (/^[0-9]$/.test(b)) btn.classList.add('digit')
  if (/^(sin|cos|tan|ln|log|sqrt)$/.test(b)) btn.classList.add('func')
    btn.addEventListener('click', () => handlePress(b))
    grid.appendChild(btn)
  })

  // clear button
  const clear = document.createElement('button')
  clear.textContent = 'C'
  clear.className = 'btn clear'
  clear.addEventListener('click', () => handlePress('C'))

  container.appendChild(grid)
  container.appendChild(clear)

  // keyboard support
  function onKey(e: KeyboardEvent) {
    const k = e.key
    if (/^[0-9]$/.test(k)) { handlePress(k); e.preventDefault(); return }
    if (['+','-','*','/','(',')','.'].includes(k)) { handlePress(k); e.preventDefault(); return }
    if (k === 'Enter') { handlePress('='); e.preventDefault(); return }
  if (k === 'Backspace') { handlePress('Back'); e.preventDefault(); return }
    if (k === 'Escape') { handlePress('C'); e.preventDefault(); return }
  }

  // attach keyboard listener when the calculator is in DOM
  setTimeout(() => {
    window.addEventListener('keydown', onKey)
  }, 0)

  // detach when removed
  const obs = new MutationObserver(() => {
    if (!document.body.contains(container)) {
      window.removeEventListener('keydown', onKey)
      obs.disconnect()
    }
  })
  obs.observe(document.body, { childList: true, subtree: true })

  return container
}
