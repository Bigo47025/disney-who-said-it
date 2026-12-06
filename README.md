<div align="center">

![Who Said It game on a phone, with a Finding Nemo quote and three character choices](docs/home.png)

[![Live](https://img.shields.io/badge/Live_app-GitHub_Pages-5ef0c3?style=flat-square&labelColor=2a1570)](https://bigo47025.github.io/disney-who-said-it/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square&labelColor=2a1570)](LICENSE)

</div>

# Who Said It? Disney Game

A multiple-choice guessing game built from the same 100 verified, kid-friendly Disney and Pixar quotes. Read the line, pick the character, and try to keep a streak going.

**[Open the live app](https://bigo47025.github.io/disney-who-said-it/)**

Unofficial fan project, not affiliated with The Walt Disney Company.

## What you can do

- Play a 10-question round
- Choose **Easy** (three answers, and the movie is named) or **Hard** (four answers, movie hidden)
- See your score and streak after each guess
- Get a kind recap if you miss, and a short celebration screen at the end

## Quote sources

The game uses the same [`quotes.json`](quotes.json) as the [Disney Quote Generator](https://bigo47025.github.io/disney-quote-generator/). Every line is copied from a cited page, mostly official [Disney News](https://news.disney.com/quotes) quote lists. Source links and attribution notes are in that file.

## Privacy

Nothing is uploaded. Score and streak exist only for the current round.

## Run it yourself

No build step and no packages.

```bash
git clone https://github.com/Bigo47025/disney-who-said-it
cd disney-who-said-it
python3 -m http.server 8000     # then open http://localhost:8000
```

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The page |
| `quotes.json` | The verified quote list and source links |
| `docs/home.png` | Screenshot used in this README |
| `tests/` | Data checks, headless Chrome tests, and the screenshot script |

## License

MIT. See [LICENSE](LICENSE).
