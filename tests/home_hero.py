"""Run with Python and Playwright Chromium against the local homepage."""

from pathlib import Path

from playwright.sync_api import sync_playwright


HOME = (Path(__file__).resolve().parents[1] / "index.html").as_uri()
FIRST = ["research/geo-ai.html", "research/physical-ai.html"]
SECOND = ["research/mapping-science.html", "research/spatial-data-science.html"]


def check_pair(page, expected):
    links = page.locator(".hero-figure a:not([inert])")
    assert links.evaluate_all("items => items.map(a => a.getAttribute('href'))") == expected
    assert all(link.is_visible() for link in links.all())


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(reduced_motion="no-preference")
        page.clock.install()
        page.goto(HOME)
        title = page.locator(".hero-copy")
        start = title.bounding_box()
        check_pair(page, FIRST)
        page.locator(".hero-left").hover()
        page.clock.fast_forward(7000)
        check_pair(page, FIRST)
        title.hover()
        for pair in (SECOND, FIRST):
            page.clock.fast_forward(6000)
            check_pair(page, pair)
            assert title.bounding_box() == start

        mobile = browser.new_page(
            viewport={"width": 390, "height": 844}, is_mobile=True,
            has_touch=True, reduced_motion="reduce",
        )
        mobile.goto(HOME)
        assert mobile.locator(".hero-pause").inner_text() == "Play slideshow"
        check_pair(mobile, FIRST)
        # A swipe must switch both panels without following the link under the finger.
        touch = mobile.context.new_cdp_session(mobile)
        y = mobile.locator(".hero-right").bounding_box()["y"] + 70
        for action, x in [("touchStart", 350), ("touchMove", 300), ("touchMove", 240)]:
            touch.send("Input.dispatchTouchEvent", {"type": action, "touchPoints": [{"x": x, "y": y}]})
        touch.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        check_pair(mobile, SECOND)
        mobile.locator(".hero-left a:visible").focus()
        mobile.keyboard.press("ArrowLeft")
        check_pair(mobile, FIRST)
        assert mobile.locator(".hero-left a:focus").get_attribute("href") == FIRST[0]
        browser.close()


if __name__ == "__main__":
    main()
