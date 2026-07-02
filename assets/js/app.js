// All checks run locally on every keystroke. Nothing is sent anywhere —
// your unreleased app name stays on your machine.

const LIMITS = {
  title: 30,
  subtitle: 30,
  keywords: 100,
  promo: 170,
  desc: 4000
};

const $ = id => document.getElementById(id);

function updateCounter(field) {
  const length = $(field).value.length;
  const limit = LIMITS[field];
  const counter = $(field + 'Count');
  counter.textContent = `${length}/${limit}`;
  counter.className = 'count' + (length > limit ? ' over' : length > limit * 0.9 ? ' near' : '');
}

// Words that appear in the app name or subtitle are already indexed by
// the App Store. Repeating them in the keyword field burns characters
// for nothing — that's the main thing this tool is for.
function indexedWords() {
  const text = ($('title').value + ' ' + $('subtitle').value).toLowerCase();
  return new Set(text.split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 1));
}

function checkKeywords() {
  const raw = $('keywords').value;
  const findings = [];

  if (!raw.trim()) {
    findings.push(['muted', 'Keyword suggestions will show up here as you type.']);
    render(findings);
    return;
  }

  const parts = raw.split(',');
  const keywords = parts.map(k => k.trim().toLowerCase()).filter(Boolean);

  // Spaces around commas count against the 100 characters.
  const wastedSpaces = raw.length - raw.replace(/\s*,\s*/g, ',').length;
  if (wastedSpaces > 0) {
    findings.push(['warn', `${wastedSpaces} character${wastedSpaces === 1 ? '' : 's'} wasted on spaces around commas. Write "a,b,c" not "a, b, c".`]);
  }

  if (parts.some(p => p.trim() === '')) {
    findings.push(['warn', 'There is an empty keyword (double comma or trailing comma).']);
  }

  const seen = new Set();
  const duplicates = new Set();
  for (const keyword of keywords) {
    if (seen.has(keyword)) duplicates.add(keyword);
    seen.add(keyword);
  }
  for (const dup of duplicates) {
    findings.push(['bad', `"${dup}" appears more than once in the keyword field.`]);
  }

  const indexed = indexedWords();
  for (const keyword of new Set(keywords)) {
    if (indexed.has(keyword)) {
      findings.push(['bad', `"${keyword}" is already in your app name or subtitle - those are indexed anyway. Free up ${keyword.length + 1} characters.`]);
    }
  }

  const remaining = LIMITS.keywords - raw.length;
  if (remaining < 0) {
    findings.push(['bad', `Keyword field is ${-remaining} characters over the limit. App Store Connect will reject it.`]);
  } else if (remaining > 15) {
    findings.push(['warn', `${remaining} characters still unused. That's room for one or two more keywords.`]);
  }

  if (findings.length === 0) {
    findings.push(['good', `Looks clean: ${keywords.length} keywords, ${remaining} characters spare, no duplicates, no overlap with the title.`]);
  }

  render(findings);
}

function render(findings) {
  $('findings').innerHTML = findings.map(([kind, text]) =>
    `<article class="card finding ${kind}">${text}</article>`
  ).join('');
}

for (const field of Object.keys(LIMITS)) {
  $(field).addEventListener('input', () => {
    updateCounter(field);
    checkKeywords();
  });
  updateCounter(field);
}
checkKeywords();
