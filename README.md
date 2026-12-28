# Rojas A — AI / ML Engineer Portfolio

A personal portfolio website: a dark, animated, single-page site that shows my AI and machine learning projects. It is built from my Figma Make design ("Build Animated Robotics Portfolio") and served by a small FastAPI app.

## What's on the page

- **Hero:** greyscale portrait with an animated scanline, rotating orbit rings, a "Hi! Good to see you." bubble and staggered text reveals. A custom cursor ring follows the mouse.
- **Scroll doors:** as you scroll, two jagged panels slide shut over the hero and a glowing crack line appears in the middle.
- **Heavyweight Projects:** a 3D card deck. Use the ← / → buttons to rotate through the projects; each card links to its repository.
- **Operating Principle:** a light section with what I focus on.
- **Contact footer:** Email, GitHub and LinkedIn links.

The layout works on phones too. Animations are switched off for visitors whose system is set to reduce motion.

## Projects featured

| # | Project | What it is |
|---|---|---|
| 01 | [ShopPilot](https://github.com/rojasantino/ShopPilot-Multi-Agent-AI-Customer-Operations-Platform) | Multi-agent AI platform for customer operations |
| 02 | [Financial RAG](https://github.com/rojasantino/financial-document-rag) | Retrieval-augmented question answering over financial documents |
| 03 | [Bank Document Classifier](https://github.com/rojasantino/bank_document_classifier) | Pipeline that identifies and routes banking documents |
| 04 | [Explainable AI](https://github.com/rojasantino/explainable_ai) | Tools for making model decisions understandable |
| 05 | [End-to-End ML](https://github.com/rojasantino/end2end-ml) | A complete ML workflow from raw data to delivery |
| 06 | [AI Chat Widget](https://github.com/rojasantino/conv_bot_ai) | Multi-tenant SaaS: an embeddable AI chat widget with an admin dashboard |

## Run it locally

Requires Python 3.10 or newer.

```bash
pip install -r requirements.txt
python run.py
```

Then open **http://127.0.0.1:8001**.

The app uses port 8001 because Docker Desktop often holds port 8000. To use a different port:

```powershell
# PowerShell
$env:PORT=9000; python run.py
```

```bash
# macOS / Linux
PORT=9000 python run.py
```

The server reloads automatically when you edit a file.

## Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/rojasantino/rojas-ai-portfolio)

The repo includes a `render.yaml` Blueprint, so Render picks up the settings automatically: a free Python web service that installs `requirements.txt` and starts with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Every push to `main` redeploys the site.

On the free plan the site goes to sleep after about 15 minutes without visitors, and the next visit takes up to a minute to wake it.

## Project structure

```
app/
  main.py         FastAPI app: serves the page and the JSON API
  data.py         Project list and profile content used by the API
  kinematics.py   Inverse-kinematics solver behind /api/kinematics/solve
  schemas.py      Request and response models
templates/
  index.html      The portfolio page (Jinja2 template)
static/
  css/portfolio.css   All page styles
  js/portfolio.js     Cursor, scroll doors and project deck
  images/             Portrait (transparent PNG) and favicon
legacy/           The previous robotics-themed version of the site, kept for reference
run.py            Starts the server locally
render.yaml       Render deployment settings
```

## Adding or editing a project

Projects appear in two places, and both should be updated:

1. **The page:** the list inside the `{% for p in [...] %}` loop in `templates/index.html`. Each entry needs `id`, `title`, `type`, `description`, `tags` and `repo`. The card counter (for example `01 / 06`) updates itself.
2. **The API:** `PROJECTS_DATA` in `app/data.py`.

## API

Interactive docs are at **http://127.0.0.1:8001/docs** while the server runs.

| Method | Path | Returns |
|---|---|---|
| GET | `/` | The portfolio page |
| GET | `/api/projects` | All projects. Add `?category=rag` to filter by category text |
| GET | `/api/projects/{id}` | One project, by id (for example `ai-chat-widget`) or by `sys-06` |
| GET | `/api/status` | Simulated system telemetry |
| POST | `/api/kinematics/solve` | Joint angles for a 3-link planar robot arm |
| POST | `/api/contact` | Accepts a contact message and returns an acknowledgement |

The telemetry, kinematics and contact endpoints come from the earlier robotics version; the current page doesn't use them. The contact endpoint doesn't store or send messages.

## Tech stack

- **Backend:** Python, FastAPI, Uvicorn, Jinja2, Pydantic
- **Frontend:** plain HTML, CSS and JavaScript, with no build step
- **Fonts:** Manrope and DM Mono, from Google Fonts

## Contact

- Email: rojasantino7@gmail.com
- GitHub: [rojasantino](https://github.com/rojasantino)
- LinkedIn: [Rojas A](https://www.linkedin.com/in/rojas-a-a33bb5259)
