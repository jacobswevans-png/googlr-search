const form = document.getElementById('searchForm');
const input = document.getElementById('query');
const clearButton = document.getElementById('clearButton');

function search(query) {
  const value = query.trim();
  if (!value) { input.focus(); return; }
  window.location.href = 'https://duckduckgo.com/?q=' + encodeURIComponent(value);
}
form.addEventListener('submit', event => { event.preventDefault(); search(input.value); });
clearButton.addEventListener('click', () => { input.value = ''; input.focus(); });
document.getElementById('luckyButton').addEventListener('click', () => {
  const ideas = ['interesting science discoveries', 'beautiful places in the world', 'how things work', 'creative ideas'];
  search(ideas[Math.floor(Math.random() * ideas.length)]);
});
const about = document.getElementById('aboutDialog');
document.getElementById('aboutButton').addEventListener('click', () => about.showModal());
document.getElementById('closeAbout').addEventListener('click', () => about.close());

const consent = document.getElementById('consentPanel');
const consentKey = 'googlr-consent-v1';
if (!localStorage.getItem(consentKey)) consent.hidden = false;
function saveConsent(value) { localStorage.setItem(consentKey, value); consent.hidden = true; }
document.getElementById('acceptConsent').addEventListener('click', () => saveConsent('accepted'));
document.getElementById('rejectConsent').addEventListener('click', () => saveConsent('rejected'));
document.getElementById('moreConsent').addEventListener('click', () => {
  const panel = document.getElementById('consentMore');
  panel.hidden = !panel.hidden;
});