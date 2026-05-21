from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied, NotFound
from django.db.models import Q
from .models import Playlist, PlaylistSong
from .serializers import PlaylistSerializer, PlaylistListSerializer, PlaylistSongSerializer
from songs.models import Song

class PlaylistListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    def get_serializer_class(self):
        return PlaylistSerializer if self.request.method == 'POST' else PlaylistListSerializer
    def get_queryset(self):
        return Playlist.objects.filter(owner=self.request.user)

class PlaylistDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = PlaylistSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return Playlist.objects.filter(Q(owner=self.request.user) | Q(is_public=True))
    def perform_update(self, serializer):
        if self.get_object().owner != self.request.user:
            raise PermissionDenied("You can only edit your own playlists.")
        serializer.save()
    def perform_destroy(self, instance):
        if instance.owner != self.request.user:
            raise PermissionDenied("You can only delete your own playlists.")
        instance.delete()

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def add_song_to_playlist(request, pk):
    try:
        playlist = Playlist.objects.get(pk=pk, owner=request.user)
    except Playlist.DoesNotExist:
        raise NotFound("Playlist not found.")
    song_id = request.data.get('song_id')
    if not song_id:
        return Response({'error': 'song_id is required.'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        song = Song.objects.get(pk=song_id)
    except Song.DoesNotExist:
        return Response({'error': 'Song not found.'}, status=status.HTTP_404_NOT_FOUND)
    if PlaylistSong.objects.filter(playlist=playlist, song=song).exists():
        return Response({'error': 'Song already in playlist.'}, status=status.HTTP_400_BAD_REQUEST)
    ps = PlaylistSong.objects.create(playlist=playlist, song=song, position=playlist.playlist_songs.count())
    return Response(PlaylistSongSerializer(ps, context={'request': request}).data, status=status.HTTP_201_CREATED)

@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def remove_song_from_playlist(request, pk, song_pk):
    try:
        playlist = Playlist.objects.get(pk=pk, owner=request.user)
    except Playlist.DoesNotExist:
        raise NotFound("Playlist not found.")
    deleted_count, _ = PlaylistSong.objects.filter(playlist=playlist, song_id=song_pk).delete()
    if deleted_count == 0:
        return Response({'error': 'Song not in playlist.'}, status=status.HTTP_404_NOT_FOUND)
    for i, ps in enumerate(playlist.playlist_songs.order_by('position')):
        ps.position = i
        ps.save(update_fields=['position'])
    return Response(status=status.HTTP_204_NO_CONTENT)
