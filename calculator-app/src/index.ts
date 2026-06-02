import './styles.css'
import { createCalculator } from './components/Calculator'

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app')!
    app.appendChild(createCalculator())
})