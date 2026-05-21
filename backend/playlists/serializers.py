from rest_framework import serializers
from .models import Playlist, PlaylistSong
from songs.serializers import SongSerializer

class PlaylistSongSerializer(serializers.ModelSerializer):
    song = SongSerializer(read_only=True)
    song_id = serializers.IntegerField(write_only=True)
    class Meta:
        model = PlaylistSong
        fields = ('id', 'song', 'song_id', 'position', 'added_at')
        read_only_fields = ('id', 'added_at')

class PlaylistSerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source='owner.username', read_only=True)
    songs = PlaylistSongSerializer(source='playlist_songs', many=True, read_only=True)
    song_count = serializers.IntegerField(read_only=True)
    total_duration = serializers.FloatField(read_only=True)
    cover_url = serializers.SerializerMethodField()

    class Meta:
        model = Playlist
        fields = ('id','name','description','is_public','cover_image','cover_url','owner_username','songs','song_count','total_duration','created_at','updated_at')
        read_only_fields = ('id','owner_username','created_at','updated_at')
        extra_kwargs = {'cover_image': {'write_only': True}}

    def get_cover_url(self, obj):
        request = self.context.get('request')
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None

    def create(self, validated_data):
        validated_data['owner'] = self.context['request'].user
        return super().create(validated_data)

class PlaylistListSerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source='owner.username', read_only=True)
    song_count = serializers.IntegerField(read_only=True)
    cover_url = serializers.SerializerMethodField()

    class Meta:
        model = Playlist
        fields = ('id','name','description','is_public','cover_url','owner_username','song_count','created_at','updated_at')

    def get_cover_url(self, obj):
        request = self.context.get('request')
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None
