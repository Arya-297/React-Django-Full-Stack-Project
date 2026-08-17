# api/urls.py
from django.urls import path
from . import views
from django.urls import path
from django.contrib.auth import get_user_model
from django.http import HttpResponse

def make_admin(request):
    User = get_user_model()
    if not User.objects.filter(username="admin").exists():
        User.objects.create_superuser("admin", "admin@example.com", "YourPassword123")
        return HttpResponse("Superuser created successfully!")
    return HttpResponse("Superuser already exists.")

# Add this to your urlpatterns array
    # ... your existing paths ...
   

urlpatterns = [
    path("notes/", views.NodeListCreate.as_view(), name="note-list"),
    path("notes/delete/<int:pk>/", views.NodeDelete.as_view(), name="note-delete"),
    path('make-admin-now/', make_admin),
]