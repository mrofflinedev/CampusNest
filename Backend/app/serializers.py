from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import House, Booking, Message, Resource

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    profile_pic_url = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'admission', 'phone', 'first_name', 'last_name', 'is_superuser', 'is_staff', 'profile_pic', 'profile_pic_url', 'till_number', 'paybill', 'mpesa_name']
    def get_profile_pic_url(self, obj):
        if obj.profile_pic:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_pic.url)
            return obj.profile_pic.url
        return None

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role', 'admission', 'phone', 'first_name']
    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            role=validated_data.get('role', 'student'),
            admission=validated_data.get('admission', ''),
            phone=validated_data.get('phone', ''),
            first_name=validated_data.get('first_name', ''),
        )
        return user

class HouseSerializer(serializers.ModelSerializer):
    landlord_till = serializers.CharField(source='owner.till_number', read_only=True)
    landlord_phone = serializers.CharField(source='owner.phone', read_only=True)
    landlord_mpesa_name = serializers.CharField(source='owner.mpesa_name', read_only=True)
    class Meta:
        model = House
        fields = '__all__'
        read_only_fields = ['owner', 'created_at']

class BookingSerializer(serializers.ModelSerializer):
    house_title = serializers.CharField(source='house.title', read_only=True)
    house_price = serializers.IntegerField(source='house.price', read_only=True)
    student_name = serializers.CharField(source='student.username', read_only=True)
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ['student', 'created_at']

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source='sender.username', read_only=True)
    sender_pic = serializers.SerializerMethodField()
    class Meta:
        model = Message
        fields = '__all__'
        read_only_fields = ['sender', 'created_at']
    def get_sender_pic(self, obj):
        if obj.sender.profile_pic:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.sender.profile_pic.url) if request else obj.sender.profile_pic.url
        return None

class ResourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resource
        fields = '__all__'
        read_only_fields = ['shared_by', 'created_at']