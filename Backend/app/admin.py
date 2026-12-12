from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, House, Booking, Message, Resource

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'role', 'phone', 'is_approved', 'is_staff')
    list_filter = ('role', 'is_approved')
    fieldsets = UserAdmin.fieldsets + (
        ('CampusNest', {'fields': (
            'role', 'admission', 'phone', 'year_of_study', 'location',
            'id_number', 'property_name', 'is_approved',
        )}),
    )

@admin.register(House)
class HouseAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'price', 'owner_name', 'status', 'created_at')
    list_filter = ('status', 'location')

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('house', 'student', 'status', 'created_at')
    list_filter = ('status',)

@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ('sender', 'channel', 'text', 'created_at')
    list_filter = ('channel',)

@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = ('title', 'course', 'shared_by_name', 'downloads')