// Grab references to every HTML input, checkbox, and button by its ID
const marketplaceId = document.getElementById('marketplaceId');
const radius = document.getElementById('radius');
const query = document.getElementById('query');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const days = document.getElementById('days');
const exact = document.getElementById('exact');
const freeOnly = document.getElementById('freeOnly');
const conditionCheckboxes = document.querySelectorAll('.condition-checkbox');
const result = document.getElementById('result');
const buildBtn = document.getElementById('build');
const copyBtn = document.getElementById('copy');
const openBtn = document.getElementById('open');

// Constructs the final Facebook Marketplace URL from the user's selected inputs
function buildUrl() {
  // If "Free items only" is checked, jump straight to Facebook's dedicated free category
  if (freeOnly.checked) {
    return 'https://facebook.com';
  }

  const base = 'https://facebook.com' + '/marketplace/';

  // encodeURIComponent safely formats the area ID for a web address
  const path = encodeURIComponent((marketplaceId.value || '').trim()) + '/search';

  // URLSearchParams automatically formats key=value pairs joined by '&'
  const params = new URLSearchParams();
  const q = (query.value || '').trim();

  if (minPrice.value) params.set('minPrice', String(minPrice.value));
  if (maxPrice.value) params.set('maxPrice', String(maxPrice.value));
  if (days.value) params.set('daysSinceListed', String(days.value));
  if (q) params.set('query', q);
  if (radius.value) params.set('radius', radius.value);

  // Collect all checked condition boxes into a comma-separated list (e.g., "new,used_good")
  const selectedConditions = Array.from(conditionCheckboxes)
                                  .filter(cb => cb.checked)
                                  .map(cb => cb.value);
  if (selectedConditions.length) params.set('itemCondition', selectedConditions.join(','));

  params.set('exact', exact.checked ? 'true' : 'false');

  // Combine base path with query string (if any parameters were set)
  return base + path + (params.toString() ? '?' + params.toString() : '');
}

// Updates the visible <pre> preview box on the page whenever an input changes
function updateResult() {
  result.textContent = buildUrl();
}

// Button click listeners
buildBtn.addEventListener('click', (e) => {
  e.preventDefault();
  updateResult();
});

copyBtn.addEventListener('click', async (e) => {
  e.preventDefault();
  const txt = buildUrl();
  try {
    // Modern browser clipboard API
    await navigator.clipboard.writeText(txt);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => copyBtn.textContent = 'Copy URL', 1200);
  } catch (err) {
    // Fallback prompt if clipboard permissions are blocked
    window.prompt('Copy this URL', txt);
  }
});

openBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.open(buildUrl(), '_blank');
});

// Live preview: re-run updateResult() immediately whenever any form field changes
[marketplaceId, radius, query, minPrice, maxPrice, days, exact, freeOnly, ...conditionCheckboxes]
  .forEach(el => el.addEventListener('input', updateResult));

// Generate the initial URL as soon as the page loads
updateResult();
