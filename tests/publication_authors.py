"""Run with Python and Playwright Chromium. Optionally pass the deployed page URL."""

import sys
from collections import defaultdict
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    page_file = Path(__file__).resolve().parents[1] / "publications.html"
    url = sys.argv[1] if len(sys.argv) > 1 else page_file.as_uri()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(url)
        page.locator("#pub-tools").wait_for()
        registry = page.evaluate("() => publicationAuthors")
        bylines = page.locator(".pub-row").evaluate_all(r"""rows => rows.map(row => {
            const byline = row.querySelector('.pub-authors');
            return [row.id, byline.dataset.authorIds.split(/\s+/), byline.dataset.authorSpelling];
        })""")

        publications = defaultdict(set)
        spellings = defaultdict(set)
        for row_id, authors, local_spelling in bylines:
            assert len(set(authors)) == len(authors), row_id
            for author in authors:
                assert author in registry, (row_id, author)
                publications[author].add(row_id)
            if local_spelling:
                spellings[local_spelling].add(row_id)
        assert set(publications) == set(registry)
        for author, aliases in registry.items():
            for alias in aliases:
                spellings[alias].update(publications[author])

        # Full-name assertions use each paper's verified IDs. Shared spellings yield the union.
        expected = defaultdict(set)
        for spelling, records in spellings.items():
            family, sep, given = spelling.partition(", ")
            variants = {spelling}
            if sep:
                if family.isascii():
                    variants.update((given + " " + family, family + " " + given))
                else:
                    variants.add(family + given)
            for variant in variants:
                expected[variant].update(records)

        # Different authors can publish names that differ only in spacing, punctuation or case.
        by_key = defaultdict(set)
        for term, records in expected.items():
            by_key["".join(c.casefold() for c in term if c.isalnum())].update(records)
        for term in expected:
            expected[term] = by_key["".join(c.casefold() for c in term if c.isalnum())]

        for author, variants in {
            "jiwan-hong": ["지완", "jiwan", "JI-WAN HONG", "홍 지 완"],
            "jaeyoung-jung": ["재영", "JAE-YOUNG JUNG"],
            "woosun-kim": ["우선", "Woo Sun", "WOO-SUN KIM"],
            "sehoon-oh": ["세훈", "sehoon"],
            "soo-hee-han": ["수희", "Suhee", "Soo-Hee"],
        }.items():
            for variant in variants:
                expected[variant] = publications[author]
        expected["건우"] = expected["박건우"]
        expected["홍"] = set().union(*(records for name, records in spellings.items()
                                     if name.startswith("홍, ")))
        expected["정재영 홍지완"] = publications["jaeyoung-jung"] & publications["jiwan-hong"]
        assert set("""
            dom-conf-60 dom-conf-62 dom-conf-65 dom-conf-67 dom-conf-70 dom-conf-72 dom-conf-74
            dom-conf-77 dom-conf-78 dom-journal-64 dom-journal-65 dom-journal-66 dom-journal-67
            int-conf-35 int-conf-36 int-conf-37 int-journal-70 int-journal-75 int-journal-76
        """.split()) <= publications["jiwan-hong"]
        assert set("""
            dom-conf-62 dom-conf-66 dom-conf-67 dom-journal-64 dom-journal-65 int-conf-35 int-journal-76
        """.split()) <= publications["jaeyoung-jung"]
        assert {"dom-journal-7", "dom-journal-8", "dom-journal-10"} <= publications["woosun-kim"]
        assert "int-conf-17" not in publications["jaeyoung-jung"] | publications["jaehoon-jung"]
        assert "dom-conf-22" in expected["박건우"] - expected["Geonu Park"]

        # Dispatch real filter events, then inspect the publication IDs, including the general search.
        results = page.evaluate("""terms => {
            const rows = [...document.querySelectorAll('.pub-row')];
            const event = new Event('input', { bubbles: true });
            return ['#pub-author', '#pub-query'].map(selector => {
                const input = document.querySelector(selector);
                const results = terms.map(term => {
                    input.value = term;
                    input.dispatchEvent(event);
                    return rows.filter(row => !row.hidden).map(row => row.id);
                });
                input.value = '';
                input.dispatchEvent(event);
                return results;
            });
        }""", list(expected))
        for term, filtered, general in zip(expected, *results):
            assert set(filtered) == expected[term], (term, set(filtered) ^ expected[term])
            # Keywords may also occur in titles or venues, e.g. the Korean word "유형".
            assert expected[term] <= set(general), (term, expected[term] - set(general))
            if term in {"홍지완", "지완", "jiwan", "재영", "세훈", "sehoon", "Woo-Sun Kim"}:
                assert set(general) == set(filtered), term

        page.set_viewport_size({"width": 390, "height": 844})
        page.locator(".pub-toggle").click()
        page.locator("#pub-author").fill("Jung, J.")
        assert page.locator("#int-conf-17").is_visible()
        page.locator("#pub-author").fill("홍지완")
        page.locator("#pub-query").fill("2025 SIGSPATIAL")
        assert page.locator(".pub-row:visible").evaluate_all("rows => rows.map(r => r.id)") == ["int-conf-36"]
        assert not errors, errors
        print(f"Checked {len(bylines)} publications, {len(registry)} author IDs, "
              f"and {len(expected)} queries in both search fields.")
        browser.close()


if __name__ == "__main__":
    main()
