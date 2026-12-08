(() => {
  const form = document.querySelector('#pub-tools');
  if (!form) return;

  const query = form.querySelector('#pub-query');
  const initialQuery = new URLSearchParams(location.search).get('q');
  if (initialQuery !== null) query.value = initialQuery;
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
      .replace(/[\u0300-\u036f]/g, '').normalize('NFC')
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  }

  // Author metadata uses "family, given" or an individual name in its original script.
  const knownNames = new Set();
  const fullNames = new Set();
  const surnames = new Set();
  const givenWords = new Set();
  let longestName = 1;
  const korean = /^[가-힣]+$/u;

  function indexAuthors(byline) {
    const names = new Set();
    if (!byline) return names;
    // Protect the comma between a surname and printed initials before splitting the byline.
    const printed = byline.textContent.replace(/(?<=[a-zÀ-ž]),\s*(?=\p{L}\.)/giu, '\t')
      .split(/\s*(?:,|&|(?<=[가-힣])\.\s+(?=[가-힣]))\s*/u);
    const spellings = printed.map(name => name.replace('\t', ','));
    if (byline.dataset.authorSpelling) spellings.push(byline.dataset.authorSpelling);
    for (const id of (byline.dataset.authorIds || '').split(/\s+/)) {
      spellings.push(...(publicationAuthors[id] || []));
    }

    function add(value, full = false) {
      if (!value) return;
      const key = value.replaceAll(' ', '');
      names.add(key);
      knownNames.add(key);
      if (full) fullNames.add(key);
      longestName = Math.max(longestName, value.split(' ').length);
    }

    for (const spelling of spellings) {
      const [family, given] = spelling.split(',').map(normalize);
      if (!given) {
        add(family, true);
        if (/[a-z]/.test(family)) family.split(' ').forEach(word => add(word));
        continue;
      }
      if (korean.test(family) && korean.test(given)) {
        add(family);
        add(family + given, true);
        add(given);
        continue;
      }
      add(family);
      surnames.add(family);
      const words = given.split(' ');
      for (const word of words) {
        givenWords.add(word);
        if (word.length > 1) add(word);
      }
      const initials = words.map(word => word[0]).join(' ');
      add(given);
      for (const variant of new Set([given, initials])) {
        add(family + ' ' + variant, true);
        add(variant + ' ' + family, true);
      }
    }
    return names;
  }

  function doiValue(value) {
    let identifier = value.trim().replace(/^doi:\s*/i, '');
    const resolver = /^(?:https?:\/\/)?(?:dx\.)?doi\.org\//i;
    if (resolver.test(identifier)) {
      const path = identifier.replace(resolver, '').split(/[?#]/, 1)[0];
      try { identifier = decodeURIComponent(path); } catch { return ''; }
    }
    return /^10\.\d{4,9}\/\S+$/i.test(identifier) ? identifier.toLowerCase() : '';
  }

  const groups = [...document.querySelectorAll('#pub-list .pub-year')].map(section => ({
    section,
    count: section.querySelector('.pub-year-count'),
    year: section.dataset.year,
    records: [...section.querySelectorAll('.pub-row')].map(row => {
      const fields = [section.dataset.year, ...['h3', '.pub-kind', '.pub-venue'].map(
        selector => row.querySelector(selector)?.textContent || ''
      )].map(normalize);
      return {
        row,
        type: row.dataset.type,
        authors: indexAuthors(row.querySelector('.pub-authors')),
        doi: doiValue(row.dataset.doi || row.querySelector('h3 a')?.getAttribute('href') || ''),
        text: ' ' + fields.join(' | ') + ' ',
        words: new Set(fields.flatMap(field => field.split(' '))),
        koreanRuns: fields.flatMap(field => (field.match(/[가-힣]+(?: [가-힣]+)*/gu) || [])
          .map(run => run.replaceAll(' ', '')))
      };
    })
  }));

  function searchTerms(input) {
    const identifiers = [];
    const remaining = input.replace(/\bdoi:\s+(?=10\.\d{4,9}\/)/gi, 'doi:').trim().split(/\s+/).filter(part => {
      const doi = doiValue(part);
      if (!doi) return true;
      identifiers.push(doi);
      return false;
    });
    const words = normalize(remaining.join(' ')).split(' ').filter(Boolean);
    const keywords = [];
    const people = [];
    const phrase = words.join(' ');
    const key = words.join('');
    if (fullNames.has(key)) {
      return { identifiers, keywords, people: [{ key, phrase: ' ' + phrase + ' ' }] };
    }
    for (let start = 0; start < words.length;) {
      let name = '';
      let end = Math.min(words.length, start + Math.max(longestName, 3));
      for (; end > start + 1; end--) {
        const phrase = words.slice(start, end).join(' ');
        if (knownNames.has(phrase.replaceAll(' ', ''))) {
          name = phrase;
          break;
        }
      }
      if (!name && start + 1 < words.length) {
        // Also bind an unlisted surname/initial combination so different coauthors cannot satisfy it.
        const first = words[start];
        const second = words[start + 1];
        const isGiven = word => givenWords.has(word) || /^[a-z]$/.test(word);
        if ((surnames.has(first) && isGiven(second)) || (isGiven(first) && surnames.has(second))) {
          name = first + ' ' + second;
          end = start + 2;
        }
      }
      // Keep every supplied initial attached to its surname, including an unknown combination.
      if (surnames.has(words[start]) && /^[a-z]$/.test(words[start + 1] || '')) {
        let afterInitials = start + 2;
        while (/^[a-z]$/.test(words[afterInitials] || '')) afterInitials++;
        if (!name || afterInitials > end) {
          end = afterInitials;
          name = words.slice(start, end).join(' ');
        }
      }
      if (name) {
        people.push({ key: name.replaceAll(' ', ''), phrase: ' ' + name + ' ' });
        start = end;
      } else {
        keywords.push(words[start++]);
      }
    }
    return { identifiers, keywords, people };
  }

  function authorTerm(key) {
    const prefix = !knownNames.has(key) && /(?:[가-힣]{2,}|[a-z]{3,})$/u.test(key);
    return { key, prefix };
  }

  function matchesAuthor(authors, { key, prefix }) {
    if (authors.has(key)) return true;
    if (prefix) {
      for (const name of authors) {
        if (name.startsWith(key)) return true;
      }
    }
    return false;
  }

  function hasKeyword(record, term) {
    const word = term.key;
    if (matchesAuthor(record.authors, term)) return true;
    if (korean.test(word)) return record.koreanRuns.some(run => run.includes(word));
    return word.length <= 2 ? record.words.has(word) : record.text.includes(word);
  }

  function authorTerms(input) {
    return input.split(/[;&]/).flatMap(part => {
      const name = normalize(part);
      if (!name) return [];
      const key = name.replaceAll(' ', '');
      if (knownNames.has(key)) return [{ key }];
      if (name.includes(' ')) {
        const { keywords, people } = searchTerms(name);
        const keys = [...keywords, ...people.map(person => person.key)];
        if (keys.length > 1 && keys.every(value => fullNames.has(value))) {
          return keys.map(value => ({ key: value }));
        }
      }
      return [authorTerm(key)];
    });
  }

  const years = new Set(groups.filter(group => group.records.length).map(group => group.year));
  const selectedYear = year.value;
  const allYears = year.querySelector('option[value=""]').textContent;
  year.replaceChildren(new Option(allYears, ''));
  for (const value of years) year.add(new Option(value, value));
  if (years.has(selectedYear)) year.value = selectedYear;
  const total = groups.reduce((count, group) => count + group.records.length, 0);

  function refresh() {
    const { identifiers, keywords, people } = searchTerms(query.value);
    const keywordTerms = keywords.map(authorTerm);
    const names = authorTerms(author.value);
    const filtering = Boolean(identifiers.length || keywords.length || people.length || names.length || year.value || type !== 'all');
    const counts = new Map();
    let available = 0;
    let matches = 0;
    for (const group of groups) {
      const yearMatches = !year.value || group.year === year.value;
      let count = 0;
      for (const record of group.records) {
        const eligible = yearMatches && names.every(term => matchesAuthor(record.authors, term))
          && identifiers.every(id => record.doi === id)
          && people.every(person => record.authors.has(person.key) || record.text.includes(person.phrase))
          && keywordTerms.every(term => hasKeyword(record, term));
        if (eligible) {
          counts.set(record.type, (counts.get(record.type) || 0) + 1);
          available++;
        }
        const show = eligible && (type === 'all' || record.type === type);
        record.row.hidden = !show;
        if (show) count++;
      }
      group.section.hidden = count === 0;
      group.count.textContent = count + (count === 1 ? ' record' : ' records');
      matches += count;
    }
    for (const button of typeButtons) {
      const category = button.dataset.type;
      button.querySelector('span').textContent = String(category === 'all' ? available : counts.get(category) || 0);
      button.setAttribute('aria-pressed', String(category === type));
    }
    updateDisclosure();
    if (!filtering) status.textContent = '';
    else if (!matches) status.textContent = 'No matching publications. Try a different search or filter.';
    else status.textContent = 'Showing ' + matches + ' of ' + total + ' records.';
  }

  function saveQuery() {
    if (!/^https?:$/.test(location.protocol)) return;
    const url = new URL(location.href);
    const term = query.value.trim();
    if ((url.searchParams.get('q') || '') === term) return;
    if (term) url.searchParams.set('q', term);
    else url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
  }

  query.addEventListener('input', refresh);
  query.addEventListener('change', saveQuery);
  author.addEventListener('input', refresh);
  year.addEventListener('change', refresh);
  for (const button of typeButtons) {
    button.addEventListener('click', () => {
      type = button.dataset.type;
      refresh();
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    saveQuery();
  });
  form.addEventListener('reset', event => {
    event.preventDefault();
    query.value = '';
    saveQuery();
    author.value = '';
    year.value = '';
    type = 'all';
    refresh();
  });
  window.addEventListener('pageshow', refresh);
  refresh();
  form.hidden = false;
})();
