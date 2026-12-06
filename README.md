<div align="center">

<a href="https://bigo47025.github.io/disney-who-said-it/"><img src="docs/hero.png" alt="Who Said It? Disney Game screenshot" width="100%"></a>

# Who Said It? Disney Game

**Ten questions: read a short Disney or Pixar line and pick who said it.**

<a href="https://bigo47025.github.io/disney-who-said-it/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-34d399?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/disney-who-said-it/)

</div>

A multiple-choice guessing game built from the same 100 verified, kid-friendly Disney and Pixar quotes. Read the line, pick the character, and try to keep a streak going.

Unofficial fan project, not affiliated with The Walt Disney Company.

## Features

- Play a 10-question round
- Choose **Easy** (three answers, and the movie is named) or **Hard** (four answers, movie hidden)
- See your score and streak after each guess
- Get a kind recap if you miss, and a short celebration screen at the end

## Privacy

Nothing is uploaded. Score and streak exist only for the current round.

## Tech

- JavaScript
- HTML
- CSS
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/disney-who-said-it.git
cd disney-who-said-it
```

No build step and no packages.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

## Project structure

```text
disney-who-said-it/
├── assets/
│   ├── css/  # styles
│   │   └── styles.css  # The page
│   └── js/  # app code
│       └── app.js  # The page
├── data/  # data files the app reads
│   └── quotes.json  # The verified quote list and source links
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   └── home.png  # Screenshot used in this README
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── tests/  # Data checks, headless Chrome tests, and the screenshot script
│   ├── browser.test.js
│   ├── data.test.js
│   └── shots.js
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
└── README.md
```

## Credits and sources

### Quote sources

The game uses the same [`data/quotes.json`](data/quotes.json) as the [Disney Quote Generator](https://bigo47025.github.io/disney-quote-generator/). Every line is copied from a cited page, mostly official [Disney News](https://news.disney.com/quotes) quote lists. Source links and attribution notes are in that file.

## License

Released under the [MIT License](LICENSE).

MIT. See [LICENSE](LICENSE).
