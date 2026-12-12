from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = [
        ('student', 'Student'),
        ('landlord', 'Landlord'),
        ('admin', 'Admin'),
    ]
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='student')
    admission = models.CharField(max_length=50, blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    year_of_study = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=100, blank=True)
    id_number = models.CharField(max_length=50, blank=True, null=True)
    property_name = models.CharField(max_length=200, blank=True)
    is_approved = models.BooleanField(default=True)
    profile_pic = models.ImageField(upload_to='profiles/', blank=True, null=True)
    till_number = models.CharField(max_length=20, blank=True, null=True)
    paybill = models.CharField(max_length=20, blank=True, null=True)
    mpesa_name = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.username} ({self.role})"

class House(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]
    title = models.CharField(max_length=200)
    location = models.CharField(max_length=100, default="Homa Bay Town")
    price = models.IntegerField()
    bedrooms = models.CharField(max_length=50, default="1 Bedroom")
    desc = models.TextField(blank=True)
    image = models.URLField(default="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800")
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="houses")
    owner_name = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Booking(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]
    house = models.ForeignKey(House, on_delete=models.CASCADE, related_name="bookings")
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="bookings")
    student_phone = models.CharField(max_length=20, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Pending")
    mpesa_code = models.CharField(max_length=20, blank=True, null=True)
    payment_status = models.CharField(max_length=20, default="Unpaid")
    landlord_till = models.CharField(max_length=20, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} -> {self.house.title}"

class Message(models.Model):
    CHANNEL_CHOICES = [
        ('general', 'General'),
        ('houses', 'Houses'),
        ('resources', 'Resources'),
        ('marketplace', 'Marketplace'),
        ('private', 'Private'),
    ]
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="messages")
    receiver_name = models.CharField(max_length=100, blank=True, null=True)
    channel = models.CharField(max_length=20, choices=CHANNEL_CHOICES, default="general")
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender.username}: {self.text[:30]}"

class Resource(models.Model):
    title = models.CharField(max_length=200)
    course = models.CharField(max_length=100)
    link = models.URLField(blank=True, null=True)
    shared_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name="resources")
    shared_by_name = models.CharField(max_length=100, blank=True)
    downloads = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title