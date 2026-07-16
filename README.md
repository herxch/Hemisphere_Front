# hemispheretires.com

Front-end for the **Hemisphere Tire** brand site, rebuilt in the style and
structure of `www.sutongctr.com` (Create React App + React Router, CSS Modules,
shared industrial design system).

## Getting started

```bash
npm install      # first time only (or copy node_modules from a sibling project)
npm start        # dev server at http://localhost:3000
npm run build    # production build in ./build
```

## Structure

```
src/
  index.css                     # design tokens (brand = blue + orange accent)
  App.js                        # routes
  assets/pic/                   # logo, hero, product & category images
  components/
    config/                     # ← brand content lives here
      site.js                   #   brand copy / hero / about / value props
      navigation.js             #   nav links
      categories.js             #   home-page fitment tiles (+ icons)
      products.js               #   full tire catalog (crawled + normalized)
      resources.js              #   warranty / tire-iq / dealer / registration
      scroll.js
    layouts/                    # Navbar, Footer, Main, About, Products,
                                # Contact, Dealer, Resources sections
    pages/                      # one component per route
    ui/                         # Button, Modal, PageHero, PageLoader, etc.
    hooks/
```

The site is **config-driven**: brand identity is isolated in `components/config`
and `assets/`, so the same component code powers the sibling `synergytire.com`
project. To change copy or add a tire, edit the relevant `config/*` file.

## Pages

Home · About · Products (grid + per-tire detail with full spec tables) ·
Dealer Locator · Warranty · Tire Registration · Tire IQ · Contact.

Product content (patterns, features, performance ratings and size tables) was
crawled from the original site and re-typed into `config/products.js`.
