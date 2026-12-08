(() => {
  const form = document.querySelector('#pub-tools');
  if (!form) return;

  const query = form.querySelector('#pub-query');
  const year = form.querySelector('#pub-year');
  const author = form.querySelector('#pub-author');
  const typeButtons = [...form.querySelectorAll('button[data-type]')];
  const status = document.querySelector('#pub-status');
  let type = 'all';

  const inputs = form.querySelector('.pub-inputs');
  const reset = form.querySelector('.pub-reset');
  const categories = form.querySelector('.pub-types');
  const secondaryFields = [year.closest('label'), author.closest('label')];
  const narrow = window.matchMedia('(max-width: 650px)');
  const actions = document.createElement('div');
  actions.className = 'pub-mobile-actions';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'pub-toggle';
  toggle.setAttribute('aria-controls', 'pub-more');
  actions.append(toggle);

  const more = document.createElement('div');
  more.id = 'pub-more';
  const fields = document.createElement('div');
  fields.className = 'pub-inputs pub-extra-fields';
  more.append(fields);
  form.append(actions, more);
  let expanded = false;

  function updateDisclosure() {
    const applied = Number(Boolean(year.value)) + Number(Boolean(author.value.trim())) + Number(type !== 'all');
    toggle.textContent = applied ? 'Filters (' + applied + ' active)' : 'Filters';
    toggle.setAttribute('aria-expanded', String(expanded));
    more.hidden = !narrow.matches || !expanded;
  }

  function arrangeControls() {
    actions.hidden = !narrow.matches;
    if (narrow.matches) {
      actions.append(reset);
      fields.append(...secondaryFields);
      more.append(categories);
    } else {
      inputs.append(...secondaryFields, reset);
      form.insertBefore(categories, actions);
    }
    updateDisclosure();
  }

  toggle.addEventListener('click', () => {
    expanded = !expanded;
    updateDisclosure();
  });
  narrow.addEventListener('change', arrangeControls);
  arrangeControls();
  function normalize(text) {
    return text.normalize('NFKD').toLowerCase()
      .replace(/[\u0300-\u036f]/g, '')
      .normalize('NFC')
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
      .trim();
  }

  function tokens(text) {
    const normalized = normalize(text);
    return normalized ? normalized.split(' ') : [];
  }

  const groups = [...document.querySelectorAll('#pub-list .pub-year')].map(section => ({
    section,
    count: section.querySelector('.pub-year-count'),
    year: section.dataset.year,
    records: [...section.querySelectorAll('.pub-row')].map(row => {
      const fields = ['.pub-kind', 'h3', '.pub-authors', '.pub-venue']
        .map(selector => row.querySelector(selector)?.textContent || '');
      return {
        row,
        type: row.dataset.type,
        authors: normalize(fields[2]),
        search: normalize([section.dataset.year, ...fields].join(' '))
      };
    })
  }));
  const typeCounts = new Map();
  const years = new Map();
  let total = 0;
  for (const group of groups) {
    if (group.records.length) {
      years.set(group.year, group.section.querySelector('h2').textContent.trim());
    }
    for (const record of group.records) {
      typeCounts.set(record.type, (typeCounts.get(record.type) || 0) + 1);
      total++;
    }
  }
  for (const button of typeButtons) {
    const count = button.dataset.type === 'all' ? total : typeCounts.get(button.dataset.type) || 0;
    button.querySelector('span').textContent = String(count);
  }
  const selectedYear = year.value;
  const allYears = year.querySelector('option[value=""]').textContent;
  year.replaceChildren(new Option(allYears, ''));
  for (const [value, label] of years) year.add(new Option(label, value));
  if (years.has(selectedYear)) year.value = selectedYear;

  function refresh() {
    const words = tokens(query.value);
    const names = tokens(author.value);
    const filtering = Boolean(words.length || names.length || year.value || type !== 'all');
    let matches = 0;
    for (const group of groups) {
      const yearMatches = !year.value || group.year === year.value;
      let count = 0;
      for (const record of group.records) {
        const show = yearMatches && (type === 'all' || record.type === type)
          && words.every(word => record.search.includes(word))
          && names.every(name => record.authors.includes(name));
        record.row.hidden = !show;
        if (show) count++;
      }
      group.section.hidden = count === 0;
      group.count.textContent = count + (count === 1 ? ' record' : ' records');
      matches += count;
    }
    typeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.type === type)));
    updateDisclosure();
    if (!filtering) status.textContent = '';
    else if (!matches) status.textContent = 'No matching publications. Try a different search or filter.';
    else status.textContent = 'Showing ' + matches + ' of ' + total + ' records.';
  }

  query.addEventListener('input', refresh);
  author.addEventListener('input', refresh);
  year.addEventListener('change', refresh);
  for (const button of typeButtons) {
    button.addEventListener('click', () => {
      type = button.dataset.type;
      refresh();
    });
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', event => {
    event.preventDefault();
    query.value = '';
    author.value = '';
    year.value = '';
    type = 'all';
    refresh();
  });
  window.addEventListener('pageshow', refresh);
  refresh();
  form.hidden = false;
})();



