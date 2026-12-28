# Rojas A — AI Engineer Portfolio

A personal portfolio website: a dark, animated site that shows my AI engineering projects. It is built from my Figma Make design ("Build Animated Robotics Portfolio") and served by a small FastAPI app.

**Live site: https://rojas-ai-portfolio-08nj.onrender.com**

## What's on the page

- **Hero:** greyscale portrait with an animated scanline, rotating orbit rings, a "Hi! Good to see you." bubble and staggered text reveals. A cursor ring follows the mouse and the portrait drifts slightly with it.
- **Scroll doors:** as you scroll, two textured panels slide shut over the hero; once they meet, a glowing crack line runs down the middle and a "RA / LOCK" badge appears. A thin progress bar at the top of the screen fills as you scroll the page.
- **Heavyweight Projects:** a 3D card deck. Rotate it with the ← / → buttons, the 01–06 buttons, the arrow keys, or a swipe on touch screens. The front card tilts and catches the light as the mouse moves over it, and a light pulse runs along its circuit graphic.
- **Project briefs:** each card's "Project brief" link opens a page for that project (`#/projects/<name>`) with its design question, a three-step workflow and a link to the next project.
- **Operating Principle:** a light section with what I focus on.
- **Contact footer:** Email, GitHub and LinkedIn links.

The layout is tuned for small phones (320px) through tablets, laptops and 2560px monitors. Animations are switched off for visitors whose system is set to reduce motion.

## Projects featured

| # | Project | What it is |
|---|---|---|
| 01 | [ShopPilot](https://github.com/rojasantino/ShopPilot-Multi-Agent-AI-Customer-Operations-Platform) | Multi-agent AI platform for customer operations |
| 02 | [Financial RAG](https://github.com/rojasantino/financial-document-rag) | Retrieval-augmented question answering over financial documents |
| 03 | [Bank Document Classifier](https://github.com/rojasantino/bank_document_classifier) | Pipeline that identifies and routes banking documents |
| 04 | [Explainable AI](https://github.com/rojasantino/explainable_ai) | Tools for making model decisions understandable |
| 05 | [End-to-End ML](https://github.com/rojasantino/end2end-ml) | A complete ML workflow from raw data to delivery |
| 06 | AI Chat Widget *(private repository)* | Multi-tenant SaaS: an embeddable AI chat widget with an admin dashboard |

Private repositories show "Private repository" on their card instead of a link, and their brief page offers a "Request access" email link.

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
  data.py         Project list and profile content (used by the page and the API)
  kinematics.py   Inverse-kinematics solver behind /api/kinematics/solve
  schemas.py      Request and response models
templates/
  index.html      The portfolio page (Jinja2 template)
static/
  css/portfolio.css   All page styles
  js/portfolio.js     Animations, project deck and project-brief pages
  images/             Portrait (transparent PNG) and favicon
legacy/           The previous robotics-themed version of the site, kept for reference
run.py            Starts the server locally
render.yaml       Render deployment settings
```

## Adding or editing a project

Edit `PROJECTS_DATA` in `app/data.py`. The cards, the project-brief pages and the API all read from it. Each entry has:

| Field | What it is |
|---|---|
| `id` | Two-digit number shown on the card, e.g. `"07"` |
| `slug` | Short name used in the brief page's address, e.g. `"my-project"` |
| `title`, `type`, `description`, `tags` | Card text |
| `repo` | GitHub link |
| `private` | `True` to hide the repository link and show "Private repository" |
| `question`, `flow` | Brief page content: the design question and three workflow steps |

The card counter, the 01–06 buttons and the "next project" links update themselves.

## API

Interactive docs are at **http://127.0.0.1:8001/docs** while the server runs.

| Method | Path | Returns |
|---|---|---|
| GET | `/` | The portfolio page |
| GET | `/api/projects` | All projects. Add `?category=rag` to filter by project type |
| GET | `/api/projects/{slug}` | One project, by slug (for example `ai-chat-widget`), number (`06`) or `sys-06` |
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
