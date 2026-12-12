from django.contrib.auth import get_user_model
from django.core import signing
from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework.exceptions import AuthenticationFailed

User = get_user_model()


class SignedTokenAuthentication(BaseAuthentication):
    token_salt = 'campusnest.auth'
    token_max_age = 60 * 60 * 24

    def authenticate(self, request):
        authorization = get_authorization_header(request).split()
        if not authorization:
            return None
        if len(authorization) != 2 or authorization[0].lower() != b'bearer':
            raise AuthenticationFailed('Invalid authorization header.')

        try:
            payload = signing.loads(
                authorization[1].decode(),
                salt=self.token_salt,
                max_age=self.token_max_age,
            )
            user = User.objects.get(pk=payload['user_id'], is_active=True)
        except (signing.BadSignature, KeyError, TypeError, UnicodeDecodeError, User.DoesNotExist):
            raise AuthenticationFailed('Invalid or expired authentication token.')

        if user.role != 'admin' and not user.is_approved:
            raise AuthenticationFailed('This account is awaiting admin approval.')
        return user, authorization[1].decode()

    def authenticate_header(self, request):
        return 'Bearer'
