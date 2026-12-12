from django.contrib.auth import authenticate, get_user_model
from django.core import signing
from django.db.models import Q
from rest_framework import status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from .models import House, Booking, Message, Resource
from .serializers import UserSerializer, RegisterSerializer, HouseSerializer, BookingSerializer, MessageSerializer, ResourceSerializer

User = get_user_model()

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response(UserSerializer(user, context={'request': request}).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=400)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    identifier = (request.data.get('username') or '').strip()
    password = request.data.get('password')
    role = request.data.get('role')
    if not identifier or not password:
        return Response({'error': 'Invalid username or password'}, status=400)

    account = User.objects.filter(
        Q(username__iexact=identifier) | Q(email__iexact=identifier) | Q(admission__iexact=identifier)
    ).first()
    user = authenticate(request, username=account.username, password=password) if account else None
    if not user:
        return Response({'error': 'Invalid username or password'}, status=400)
    if user.is_superuser:
        user.role = 'admin'
        user.save()
    if role and user.role != role and not user.is_superuser:
        return Response({'error': f'This account is {user.role}, not {role}'}, status=400)
    if user.role != 'admin' and not user.is_approved:
        return Response(
            {'error': 'Your account is awaiting admin approval. You can log in after an admin approves it.'},
            status=status.HTTP_403_FORBIDDEN,
        )
    token = signing.dumps({'user_id': user.pk}, salt='campusnest.auth', compress=True)
    return Response({
        'user': UserSerializer(user, context={'request': request}).data,
        'token': token,
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(UserSerializer(request.user, context={'request': request}).data)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserSerializer

    def get_permissions(self):
        if self.action in ('list', 'approve', 'create', 'destroy'):
            return [IsAdminUser()]
        return [IsAuthenticated()]

    def get_queryset(self):
        queryset = super().get_queryset()
        if self.request.user.is_staff or self.request.user.is_superuser:
            return queryset
        return queryset.filter(pk=self.request.user.pk)

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        user = self.get_object()
        if user.role not in ('student', 'landlord'):
            return Response({'error': 'Only student and landlord accounts can be approved.'}, status=400)
        user.is_approved = True
        user.save(update_fields=['is_approved'])
        return Response(UserSerializer(user, context={'request': request}).data)

class HouseViewSet(viewsets.ModelViewSet):
    queryset = House.objects.all().order_by('-created_at')
    serializer_class = HouseSerializer

    def get_permissions(self):
        if self.action in ('update', 'partial_update', 'destroy'):
            return [IsAuthenticated()]
        return [IsAuthenticatedOrReadOnly()]

    def perform_create(self, serializer):
        if self.request.user.role != 'landlord':
            raise PermissionDenied('Only landlords can post houses.')
        serializer.save(
            owner=self.request.user,
            owner_name=self.request.user.get_full_name() or self.request.user.username,
            status='Pending',
        )

    def perform_update(self, serializer):
        house = self.get_object()
        is_admin = self.request.user.is_staff or self.request.user.is_superuser
        if not is_admin and house.owner_id != self.request.user.pk:
            raise PermissionDenied('You can only edit your own properties.')
        if not is_admin and 'status' in self.request.data and self.request.data['status'] != house.status:
            raise PermissionDenied('Only an admin can change property approval status.')
        if is_admin:
            serializer.save()
        else:
            serializer.save(owner=house.owner, owner_name=house.owner_name, status=house.status)

    def perform_destroy(self, instance):
        if not (self.request.user.is_staff or self.request.user.is_superuser) and instance.owner_id != self.request.user.pk:
            raise PermissionDenied('You can only delete your own properties.')
        instance.delete()

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all().order_by('-created_at')
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        if self.request.user.role != 'student':
            raise PermissionDenied('Only students can create bookings.')
        serializer.save(student=self.request.user)

class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all().order_by('created_at')
    serializer_class = MessageSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ['get', 'post', 'head', 'options']

    def get_queryset(self):
        qs = super().get_queryset()
        channel = self.request.query_params.get('channel')
        if channel:
            qs = qs.filter(channel=channel)
        return qs

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

class ResourceViewSet(viewsets.ModelViewSet):
    queryset = Resource.objects.all().order_by('-created_at')
    serializer_class = ResourceSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(shared_by=self.request.user, shared_by_name=self.request.data.get('shared_by_name', ''))
