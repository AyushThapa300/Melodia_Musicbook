from django.urls import path
from .views import PlaylistListCreateView, PlaylistDetailView, add_song_to_playlist, remove_song_from_playlist

urlpatterns = [
    path('', PlaylistListCreateView.as_view(), name='playlist-list'),
    path('<int:pk>/', PlaylistDetailView.as_view(), name='playlist-detail'),
    path('<int:pk>/add-song/', add_song_to_playlist, name='playlist-add-song'),
    path('<int:pk>/remove-song/<int:song_pk>/', remove_song_from_playlist, name='playlist-remove-song'),
]
