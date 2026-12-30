from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Shelf Tilt")
    expect(q('#count')).to_have_text('3 shelves')
    expect(q('.shelf i')).to_have_count(11)
    shot(1)
    q('#width').fill('250')
    expect(q('#count')).to_have_text('2 shelves')
    shot(2)
    q('#stack').fill('120, 87, 65, 78, 22, 114, 61, 35')
    q('#group').click()
    expect(q('.shelf i')).to_have_count(8)
    expect(q('#count')).to_have_text('3 shelves')
    shot(3)
    q('#stack').fill('0')
    expect(q('#error')).to_be_visible()
    q('#reset').click()
    expect(q('.shelf i')).to_have_count(11)
