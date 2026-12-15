from django.http import FileResponse, Http404
from django.urls import include, path, re_path
from django.contrib import admin
from django.conf import settings
from pathlib import Path
from donations.views import HealthView

def frontend_file(request, asset=""):
    root = (settings.BASE_DIR / "static").resolve()
    target = (root / asset).resolve()
    if root not in target.parents and target != root:
        raise Http404()
    if target.is_file():
        return FileResponse(target.open("rb"))
    if Path(asset).suffix:
        raise Http404()
    return FileResponse((root / "index.html").open("rb"))

urlpatterns = [
    path("api/health/", HealthView.as_view()),
    path("admin/", admin.site.urls),
    path("api/", include("donations.urls")),
    re_path(r"^(?!api/|admin/)(?P<asset>.*)$", frontend_file),
]

