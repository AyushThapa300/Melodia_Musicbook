from django.urls import path
from .views import SongListView, SongUploadView, SongDetailView, MySongsView, play_song

urlpatterns = [
    path('', SongListView.as_view(), name='song-list'),
    path('upload/', SongUploadView.as_view(), name='song-upload'),
    path('mine/', MySongsView.as_view(), name='my-songs'),
    path('<int:pk>/', SongDetailView.as_view(), name='song-detail'),
    path('<int:pk>/play/', play_song, name='song-play'),
]
