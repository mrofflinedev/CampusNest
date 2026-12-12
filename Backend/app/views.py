from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth import authenticate, get_user_model
from .models import House, Booking, Message, Resource
from .serializers import UserSerializer, RegisterSerializer, HouseSerializer, BookingSerializer, MessageSerializer, ResourceSerializer

User = get_user_model()

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(UserSerializer(user, context={'request': request}).data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    role = request.data.get('role')
    user = authenticate(username=username, password=password)
    if not user:
        return Response({'error': 'Invalid username or password'}, status=400)
    if user.is_superuser:
        user.role = 'admin'
        user.save()
    if role and user.role != role and not user.is_superuser:
        return Response({'error': f'This account is {user.role}, not {role}'}, status=400)
    return Response(UserSerializer(user, context={'request': request}).data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(UserSerializer(request.user, context={'request': request}).data)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class HouseViewSet(viewsets.ModelViewSet):
    queryset = House.objects.all().order_by('-created_at')
    serializer_class = HouseSerializer
    permission_classes = [AllowAny]
    def perform_create(self, serializer):
        owner = self.request.user if self.request.user.is_authenticated else User.objects.first()
        serializer.save(owner=owner, owner_name=self.request.data.get('owner_name', ''))

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all().order_by('-created_at')
    serializer_class = BookingSerializer
    permission_classes = [AllowAny]
    def perform_create(self, serializer):
        student = self.request.user if self.request.user.is_authenticated else User.objects.first()
        serializer.save(student=student)

class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all().order_by('created_at')
    serializer_class = MessageSerializer
    permission_classes = [AllowAny]
    def get_queryset(self):
        qs = super().get_queryset()
        channel = self.request.query_params.get('channel')
        if channel:
            qs = qs.filter(channel=channel)
        return qs
    def perform_create(self, serializer):
        sender = self.request.user if self.request.user.is_authenticated else User.objects.first()
        serializer.save(sender=sender)

class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all().order_by('-created_at')
    serializer_class = ResourceSerializer
    permission_classes = [AllowAny]
    def perform_create(self, serializer):
        shared_by = self.request.user if self.request.user.is_authenticated else User.objects.first()
        serializer.save(shared_by=shared_by, shared_by_name=self.request.data.get('shared_by_name', ''))