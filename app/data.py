from typing import List, Dict, Any

BIO_DATA: Dict[str, Any] = {
    "name": "Rojas A",
    "full_name": "Rojas Antino",
    "tagline": "AI ENGINEER · AVAILABLE 2026",
    "greeting": "HI, I’M ROJAS. SMILE—YOU’RE HERE.",
    "headline_solid_1": "BUILDING",
    "headline_outline": "INTELLIGENT",
    "headline_solid_2": "SYSTEMS.",
    "summary": "I engineer autonomous AI products that think clearly, explain their choices, and deliver measurable outcomes.",
    "subject_id": "SUBJECT / RA-01",
    "human_machine": "HUMAN × MACHINE",
    "scroll_hint": "SCROLL TO INITIATE ——————",
    "email": "rojasantino7@gmail.com",
    "github": "https://github.com/rojasantino",
    "linkedin": "https://www.linkedin.com/in/rojas-a-a33bb5259",
    "portrait": "/static/images/rojas-portrait.png",
}

# Single source of truth for the project cards, the project brief pages and /api/projects.
# "private": True hides the repository link and shows a "private repository" note instead.
PROJECTS_DATA: List[Dict[str, Any]] = [
    {
        "id": "01",
        "slug": "shoppilot",
        "title": "ShopPilot",
        "type": "Multi-Agent AI · Customer Operations",
        "description": "An autonomous customer operations platform where specialized AI agents coordinate support, decisions, and action.",
        "tags": ["Python", "Multi-Agent", "Automation"],
        "repo": "https://github.com/rojasantino/ShopPilot-Multi-Agent-AI-Customer-Operations-Platform",
        "private": False,
        "question": "How can specialized agents work together on a customer request without losing context between handoffs?",
        "flow": ["Receive a customer request", "Coordinate specialized agents", "Decide on a response or action"],
    },
    {
        "id": "02",
        "slug": "financial-rag",
        "title": "Financial RAG",
        "type": "Retrieval-Augmented Intelligence",
        "description": "A focused RAG system that turns dense financial documents into grounded, searchable intelligence.",
        "tags": ["Python", "RAG", "LLM"],
        "repo": "https://github.com/rojasantino/financial-document-rag",
        "private": False,
        "question": "How can someone ask a question about a dense financial document and trace the answer back to relevant passages?",
        "flow": ["Ingest financial documents", "Retrieve relevant passages", "Generate a grounded answer"],
    },
    {
        "id": "03",
        "slug": "bank-document-classifier",
        "title": "Bank Document Classifier",
        "type": "Document AI · Classification",
        "description": "A production-minded pipeline for identifying and routing complex banking documents with confidence.",
        "tags": ["Python", "NLP", "MIT"],
        "repo": "https://github.com/rojasantino/bank_document_classifier",
        "private": False,
        "question": "How can a team identify incoming banking documents consistently so they reach the right destination?",
        "flow": ["Receive a banking document", "Predict the document category", "Route by document type"],
    },
    {
        "id": "04",
        "slug": "explainable-ai",
        "title": "Explainable AI",
        "type": "Transparent Machine Learning",
        "description": "Making model behavior legible through interpretable outputs, visual evidence, and decision tracing.",
        "tags": ["Python", "XAI", "ML"],
        "repo": "https://github.com/rojasantino/explainable_ai",
        "private": False,
        "question": "What evidence would help someone understand why a model made a prediction instead of just accepting the result?",
        "flow": ["Generate a model prediction", "Inspect the factors behind it", "Present the evidence"],
    },
    {
        "id": "05",
        "slug": "end-to-end-ml",
        "title": "End-to-End ML",
        "type": "Production ML Systems",
        "description": "A complete machine learning workflow from raw data and experimentation to dependable delivery.",
        "tags": ["Python", "MLOps", "Pipeline"],
        "repo": "https://github.com/rojasantino/end2end-ml",
        "private": False,
        "question": "How do you carry a machine learning idea from raw data and an experiment to a repeatable delivery process?",
        "flow": ["Prepare raw data", "Train and evaluate a model", "Package the workflow for delivery"],
    },
    {
        "id": "06",
        "slug": "ai-chat-widget",
        "title": "AI Chat Widget",
        "type": "Multi-Tenant SaaS · Conversational AI",
        "description": "An embeddable AI chat assistant for business websites, with an admin dashboard for bots, conversations, visitors, and webhooks.",
        "tags": ["FastAPI", "Angular", "PostgreSQL"],
        "repo": "https://github.com/rojasantino/conv_bot_ai",
        "private": True,
        "question": "How can a business add an AI assistant to its website and still manage every bot, conversation, and visitor from one place?",
        "flow": ["Embed the widget on a website", "Route each visitor to the right bot", "Manage conversations from the dashboard"],
    },
]

OPERATING_PRINCIPLE: Dict[str, Any] = {
    "section_num": "02",
    "section_title": "OPERATING PRINCIPLE",
    "subheading": "NOT JUST MODELS.",
    "headline_line_1_sans": "Machines that ",
    "headline_line_1_serif": "reason.",
    "headline_line_2_sans": "Products that ",
    "headline_line_2_serif": "perform.",
    "paragraph": "My work sits at the intersection of applied AI, machine learning, and thoughtful product engineering—turning complex systems into clear experiences.",
    "meta_table": [
        {"label": "LANGUAGE", "value": "PYTHON"},
        {"label": "FOCUS", "value": "AGENTIC AI"},
        {"label": "MODE", "value": "BUILD / SHIP"}
    ]
}

FOOTER_DATA: Dict[str, Any] = {
    "subheading": "HAVE A SYSTEM IN MIND?",
    "headline_solid": "LET'S BUILD",
    "headline_outline": "WHAT'S NEXT.",
    "buttons": [
        {"label": "EMAIL", "url": "mailto:rojasantino7@gmail.com", "target": "_self"},
        {"label": "GITHUB", "url": "https://github.com/rojasantino", "target": "_blank"},
        {"label": "LINKEDIN", "url": "https://www.linkedin.com/in/rojas-a-a33bb5259", "target": "_blank"}
    ],
    "copyright": "RA © 2026",
    "intent": "ENGINEERED WITH INTENT",
    "back_to_top": "BACK TO TOP ↑"
}
