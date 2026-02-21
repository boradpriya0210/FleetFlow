from fastapi import APIRouter, Request
from fastapi.templating import Jinja2Templates

router = APIRouter()
templates = Jinja2Templates(directory="frontend/templates")

@router.get("/")
def get_dashboard(request: Request):
    """Serve the Command Center Dashboard."""
    return templates.TemplateResponse("dashboard.html", {"request": request})
