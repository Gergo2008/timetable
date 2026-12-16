import { renderClock, renderRules, renderInfo } from './render';
import './style.css';
import { getData, getLessonInfo } from './util';

let rulesData = null

async function init() {
  rulesData = await getData()
  if (!rulesData) return
  renderRules(rulesData)
  handleUpdate()
  setInterval(handleUpdate, 1000)
}

window.handleUpdate = function handleUpdate() {
  if (!rulesData) return
  const selected = document.querySelector('input[name="rules"]:checked').value
  const rules = rulesData[selected].rules
  const now = new Date()
  const currentTime = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`
  renderClock()
  renderInfo(getLessonInfo(rules, currentTime))
}

init()