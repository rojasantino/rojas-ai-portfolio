from typing import List, Dict, Any

BIO_DATA: Dict[str, Any] = {
    "name": "Rojas A",
    "full_name": "Rojas Antino",
    "tagline": "AI / ML ENGINEER · AVAILABLE 2026",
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
    "portrait": "/static/images/rojas_portrait.jpg",
}

PROJECTS_DATA: List[Dict[str, Any]] = [
    {
        "id": "shoppilot",
        "sys_id": "SYS-01",
        "category_label": "Multi-Agent AI · Customer Operations",
        "title": "ShopPilot",
        "summary": "An autonomous customer operations platform where specialized AI agents coordinate support, decisions, and action.",
        "tags": ["Python", "Multi-Agent", "Automation"],
        "github_url": "https://github.com/rojasantino/ShopPilot-Multi-Agent-AI-Customer-Operations-Platform.git"
    },
    {
        "id": "financial-rag",
        "sys_id": "SYS-02",
        "category_label": "Retrieval-Augmented Generation · Financial Intelligence",
        "title": "Financial RAG",
        "summary": "A high-performance retrieval engine that turns dense financial filings and balance sheets into verified answers with citation provenance.",
        "tags": ["Python", "RAG", "FAISS"],
        "github_url": "https://github.com/rojasantino/financial-document-rag.git"
    },
    {
        "id": "bank-classifier",
        "sys_id": "SYS-03",
        "category_label": "Document AI · Computer Vision & NLP",
        "title": "Bank Classifier",
        "summary": "Automated document classification pipeline for enterprise banking, extracting structure and sorting high-stakes paperwork.",
        "tags": ["Python", "PyTorch", "Vision NLP"],
        "github_url": "https://github.com/rojasantino/bank_document_classifier.git"
    },
    {
        "id": "explainable-ai",
        "sys_id": "SYS-04",
        "category_label": "Model Interpretability · Trust & Auditability",
        "title": "Explainable AI",
        "summary": "A diagnostic framework that makes black-box machine learning decisions transparent, auditable, and human-understandable.",
        "tags": ["Python", "SHAP", "Interpretability"],
        "github_url": "https://github.com/rojasantino/explainable_ai.git"
    },
    {
        "id": "end2end-ml",
        "sys_id": "SYS-05",
        "category_label": "Production MLOps · Full-Lifecycle Engineering",
        "title": "End2End ML",
        "summary": "A complete machine learning lifecycle pipeline taking systems from raw ingestion to monitored, production-ready inference endpoints.",
        "tags": ["Python", "MLOps", "Docker"],
        "github_url": "https://github.com/rojasantino/end2end-ml.git"
    },
    {
        "id": "ai-chat-widget",
        "sys_id": "SYS-06",
        "category_label": "Multi-Tenant SaaS · Conversational AI",
        "title": "AI Chat Widget",
        "summary": "An embeddable AI chat assistant for business websites, with an admin dashboard for bots, conversations, visitors, and webhooks.",
        "tags": ["FastAPI", "Angular", "PostgreSQL"],
        "github_url": "https://github.com/rojasantino/conv_bot_ai"
    }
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
