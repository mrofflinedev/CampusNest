from django.test import TestCase
from rest_framework.test import APIClient
from .models import User


class RegistrationApprovalTests(TestCase):
    def setUp(self):
        User.objects.create_superuser(
            username='siteadmin',
            email='admin@campusnest.test',
            password='Admin-password-123',
        )
        self.admin_client = APIClient()
        response = self.admin_client.post('/api/auth/login/', {
            'username': 'siteadmin',
            'password': 'Admin-password-123',
            'role': 'admin',
        }, format='json')
        self.assertEqual(response.status_code, 200)
        self.admin_client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['token']}")

    def register_student(self):
        client = APIClient()
        response = client.post('/api/auth/register/', {
            'role': 'student',
            'full_name': 'Nia Wanjiru',
            'email': 'nia@campusnest.test',
            'password': 'Student-password-123',
            'admission': 'TMU/BSC/123/2026',
            'phone': '0712345678',
            'year_of_study': 'Year 2',
            'location': 'Arujo',
        }, format='json')
        return client, response

    def approve_account(self, account_id):
        response = self.admin_client.post(f'/api/users/{account_id}/approve/')
        self.assertEqual(response.status_code, 200)

    def login(self, identifier, role):
        client = APIClient()
        response = client.post('/api/auth/login/', {
            'username': identifier,
            'password': 'Student-password-123' if role == 'student' else 'Landlord-password-123',
            'role': role,
        }, format='json')
        return client, response

    def test_student_cannot_login_until_admin_approves_account(self):
        _, registration = self.register_student()
        self.assertEqual(registration.status_code, 201)
        self.assertFalse(registration.data['is_approved'])
        self.assertNotIn('token', registration.data)

        _, pending_login = self.login('TMU/BSC/123/2026', 'student')
        self.assertEqual(pending_login.status_code, 403)
        self.assertIn('awaiting admin approval', pending_login.data['error'])

        self.approve_account(registration.data['id'])
        student_client, approved_login = self.login('TMU/BSC/123/2026', 'student')
        self.assertEqual(approved_login.status_code, 200)
        student_client.credentials(HTTP_AUTHORIZATION=f"Bearer {approved_login.data['token']}")
        self.assertEqual(student_client.get('/api/auth/me/').status_code, 200)

    def test_landlord_can_login_by_email_after_approval_and_id_is_admin_only(self):
        registration_client = APIClient()
        registration = registration_client.post('/api/auth/register/', {
            'role': 'landlord',
            'full_name': 'Miriam Akinyi',
            'email': 'miriam@campusnest.test',
            'password': 'Landlord-password-123',
            'id_number': '12345678',
            'property_name': 'Sunshine Apartments',
            'location': 'Arujo',
        }, format='json')
        self.assertEqual(registration.status_code, 201)
        self.assertNotIn('id_number', registration.data)

        _, pending_login = self.login('miriam@campusnest.test', 'landlord')
        self.assertEqual(pending_login.status_code, 403)

        self.approve_account(registration.data['id'])
        landlord_client, approved_login = self.login('miriam@campusnest.test', 'landlord')
        self.assertEqual(approved_login.status_code, 200)
        landlord_client.credentials(HTTP_AUTHORIZATION=f"Bearer {approved_login.data['token']}")
        profile = landlord_client.get('/api/auth/me/')
        self.assertEqual(profile.status_code, 200)
        self.assertNotIn('id_number', profile.data)

        admin_users = self.admin_client.get('/api/users/')
        landlord = next(user for user in admin_users.data if user['id'] == registration.data['id'])
        self.assertEqual(landlord['id_number'], '12345678')

    def test_chat_uses_authenticated_sender_and_rejects_anonymous_posts(self):
        _, registration = self.register_student()
        self.assertEqual(registration.status_code, 201)
        student = User.objects.get(pk=registration.data['id'])
        self.approve_account(student.pk)
        student_client, login_response = self.login(student.admission, 'student')
        self.assertEqual(login_response.status_code, 200)
        student_client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_response.data['token']}")

        anonymous_response = APIClient().post('/api/messages/', {
            'channel': 'general',
            'text': 'Anonymous message',
        }, format='json')
        self.assertEqual(anonymous_response.status_code, 401)

        message_response = student_client.post('/api/messages/', {
            'channel': 'general',
            'text': 'Hello from a student',
            'sender': self.admin_client.get('/api/auth/me/').data['id'],
        }, format='json')
        self.assertEqual(message_response.status_code, 201)
        self.assertEqual(message_response.data['sender_id'], student.pk)
        self.assertEqual(message_response.data['sender_name'], 'Nia Wanjiru')
