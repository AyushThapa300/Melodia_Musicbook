from rest_framework import serializers
from .models import Song

class SongSerializer(serializers.ModelSerializer):
    uploaded_by_username = serializers.CharField(source='uploaded_by.username', read_only=True)
    audio_url = serializers.SerializerMethodField()
    cover_url = serializers.SerializerMethodField()

    class Meta:
        model = Song
        fields = ('id','title','artist','album','genre','duration','audio_file','audio_url','cover_image','cover_url','play_count','uploaded_by_username','created_at')
        read_only_fields = ('id','play_count','uploaded_by_username','created_at')
        extra_kwargs = {'audio_file': {'write_only': True}, 'cover_image': {'write_only': True}}

    def get_audio_url(self, obj):
        request = self.context.get('request')
        if obj.audio_file and request:
            return request.build_absolute_uri(obj.audio_file.url)
        return None

    def get_cover_url(self, obj):
        request = self.context.get('request')
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None

class SongUploadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Song
        fields = ('id','title','artist','album','genre','audio_file','cover_image','duration')

    def create(self, validated_data):
        validated_data['uploaded_by'] = self.context['request'].user
        return super().create(validated_data)
