# api/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("notes/", views.NodeListCreate.as_view(), name="note-list"),
    path("notes/delete/<int:pk>/", views.NodeDelete.as_view(), name="note-delete"),
]