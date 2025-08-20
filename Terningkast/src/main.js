import './style.css'
import { dice } from './dice.js'

document.querySelector('#app').innerHTML = `
  <div>
    <h1>Terningkast</h1>
    <p>dine terninger:</p>
    <section id="numberSection">
      <span id="number1"></span>
      <span id="number2"></span>
    </section>
    <br>
    <button id="throwDice">Kast terninger!</button>
  </div>
`

dice()
