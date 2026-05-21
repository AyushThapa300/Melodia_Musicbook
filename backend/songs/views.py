from rest_framework import generics, permissions, filters, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.exceptions import PermissionDenied
from .models import Song
from .serializers import SongSerializer, SongUploadSerializer

class SongListView(generics.ListAPIView):
    serializer_class = SongSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'artist', 'album', 'genre']
    ordering_fields = ['title', 'artist', 'play_count', 'created_at']
    def get_queryset(self):
        qs = Song.objects.all()
        genre = self.request.query_params.get('genre')
        artist = self.request.query_params.get('artist')
        if genre: qs = qs.filter(genre__icontains=genre)
        if artist: qs = qs.filter(artist__icontains=artist)
        return qs

class SongUploadView(generics.CreateAPIView):
    serializer_class = SongUploadSerializer
    permission_classes = [permissions.IsAuthenticated]

class SongDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Song.objects.all()
    permission_classes = [permissions.IsAuthenticated]
    def get_serializer_class(self):
        return SongUploadSerializer if self.request.method in ['PUT','PATCH'] else SongSerializer
    def perform_destroy(self, instance):
        if instance.uploaded_by != self.request.user:
            raise PermissionDenied("You can only delete your own songs.")
        instance.audio_file.delete(save=False)
        if instance.cover_image: instance.cover_image.delete(save=False)
        instance.delete()

class MySongsView(generics.ListAPIView):
    serializer_class = SongSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self):
        return Song.objects.filter(uploaded_by=self.request.user)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def play_song(request, pk):
    try:
        song = Song.objects.get(pk=pk)
        song.increment_play_count()
        return Response({'play_count': song.play_count})
    except Song.DoesNotExist:
        return Response({'error': 'Song not found.'}, status=status.HTTP_404_NOT_FOUND)
