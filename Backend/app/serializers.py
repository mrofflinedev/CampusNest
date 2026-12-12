from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.db.models import Q
from .models import House, Booking, Message, Resource

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    profile_pic_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'role', 'admission', 'phone',
            'year_of_study', 'location', 'id_number', 'property_name',
            'is_approved', 'first_name', 'last_name', 'is_superuser',
            'is_staff', 'profile_pic', 'profile_pic_url', 'till_number',
            'paybill', 'mpesa_name',
        ]
        read_only_fields = [
            'id', 'username', 'email', 'role', 'admission', 'phone',
            'year_of_study', 'location', 'id_number', 'property_name',
            'is_approved', 'first_name', 'last_name', 'is_superuser',
            'is_staff', 'profile_pic_url',
        ]

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get('request')
        if not request or not (request.user.is_staff or request.user.is_superuser):
            fields.pop('id_number', None)
        return fields

    def get_profile_pic_url(self, obj):
        if obj.profile_pic:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_pic.url)
            return obj.profile_pic.url
        return None

class RegisterSerializer(serializers.Serializer):
    ROLE_CHOICES = (('student', 'Student'), ('landlord', 'Landlord'))

    role = serializers.ChoiceField(choices=ROLE_CHOICES)
    full_name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    admission = serializers.CharField(max_length=50, required=False, allow_blank=True)
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True)
    year_of_study = serializers.CharField(max_length=20, required=False, allow_blank=True)
    location = serializers.CharField(max_length=100)
    id_number = serializers.CharField(max_length=50, required=False, allow_blank=True)
    property_name = serializers.CharField(max_length=200, required=False, allow_blank=True)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value

    def validate(self, attrs):
        if not attrs['full_name'].strip():
            raise serializers.ValidationError({'full_name': 'Full name is required.'})
        attrs['full_name'] = attrs['full_name'].strip()
        attrs['location'] = attrs['location'].strip()
        if attrs['role'] == 'student':
            attrs['admission'] = attrs.get('admission', '').strip()
            attrs['phone'] = attrs.get('phone', '').strip()
            attrs['year_of_study'] = attrs.get('year_of_study', '').strip()
            if not attrs.get('admission'):
                raise serializers.ValidationError({'admission': 'Admission number is required.'})
            if not attrs.get('phone'):
                raise serializers.ValidationError({'phone': 'Phone number is required.'})
            if not attrs.get('year_of_study'):
                raise serializers.ValidationError({'year_of_study': 'Year of study is required.'})
            if User.objects.filter(
                Q(username__iexact=attrs['admission']) | Q(admission__iexact=attrs['admission'])
            ).exists():
                raise serializers.ValidationError({'admission': 'An account with this admission number already exists.'})
        else:
            attrs['id_number'] = attrs.get('id_number', '').strip()
            attrs['property_name'] = attrs.get('property_name', '').strip()
            if not attrs.get('id_number'):
                raise serializers.ValidationError({'id_number': 'ID number is required.'})
            if not attrs.get('property_name'):
                raise serializers.ValidationError({'property_name': 'Property name is required.'})
        if not attrs['location'].strip():
            raise serializers.ValidationError({'location': 'Place of residence is required.'})
        return attrs

    def create(self, validated_data):
        full_name = validated_data.pop('full_name').strip().split()
        first_name = full_name[0]
        last_name = ' '.join(full_name[1:])
        role = validated_data['role']
        if role == 'student':
            username = validated_data['admission']
        else:
            username = validated_data['email'].split('@')[0][:140]
            base_username = username
            suffix = 1
            while User.objects.filter(username__iexact=username).exists():
                username = f'{base_username[:140 - len(str(suffix))]}{suffix}'
                suffix += 1
        user = User.objects.create_user(
            username=username,
            email=validated_data['email'],
            password=validated_data['password'],
            role=role,
            admission=validated_data.get('admission') or None,
            phone=validated_data.get('phone', ''),
            year_of_study=validated_data.get('year_of_study', ''),
            location=validated_data['location'],
            id_number=validated_data.get('id_number') or None,
            property_name=validated_data.get('property_name', ''),
            first_name=first_name,
            last_name=last_name,
            is_approved=False,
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
    sender_name = serializers.SerializerMethodField()
    sender_id = serializers.IntegerField(read_only=True)
    sender_pic = serializers.SerializerMethodField()

    class Meta:
        model = Message
        fields = [
            'id', 'sender', 'sender_id', 'sender_name', 'sender_pic',
            'receiver_name', 'channel', 'text', 'created_at',
        ]
        read_only_fields = ['sender', 'created_at']

    def get_sender_name(self, obj):
        return obj.sender.get_full_name() or obj.sender.username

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