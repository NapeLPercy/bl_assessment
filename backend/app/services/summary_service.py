from fastapi import HTTPException, status

from app.repositories.group_repository import compute_group_stats

from app.services.metrics_service import build_group_metrics
from app.services.fallback_service import generate_fallback_summary

from app.ai.prompt_builder import build_summary_prompt
from app.ai.openai_client import generate_summary



def create_group_summary(group_id:str):

    stats = compute_group_stats(group_id)


    if not stats:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Group not found"
        )

    metrics = build_group_metrics(stats)


    try:

        prompt = build_summary_prompt(metrics)

        summary = generate_summary(prompt)


    except Exception:
        summary = generate_fallback_summary(metrics)


    return {
        "summary": summary,
       # "metrics": metrics
    }