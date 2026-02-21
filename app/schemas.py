from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime
from app.models import UserRole
from pydantic.alias_generators import to_camel

# Base model for shared properties
class FleetFlowBaseModel(BaseModel):
    model_config = ConfigDict(
        populate_by_name=True,
        alias_generator=to_camel,
        from_attributes=True
    )

class NotificationPreferences(FleetFlowBaseModel):
    email: bool = True
    sms: bool = False
    push: bool = True

class UserBase(FleetFlowBaseModel):
    name: str
    email: EmailStr
    role: UserRole = UserRole.DISPATCHER
    avatar: Optional[str] = None
    phone: Optional[str] = None

# Properties to receive via API on creation
class UserCreate(UserBase):
    password: str

# Properties to receive via API on update
class UserUpdate(FleetFlowBaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[UserRole] = None
    password: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None

# Properties shared by models stored in DB
class UserInDBBase(UserBase):
    id: int
    created_at: datetime
    notify_email: bool = True
    notify_sms: bool = False
    notify_push: bool = True

# Properties to return to client
class User(UserInDBBase):
    @property
    def notification_preferences(self) -> NotificationPreferences:
        return NotificationPreferences(
            email=self.notify_email,
            sms=self.notify_sms,
            push=self.notify_push
        )
    
    # We serialize the property manually if needed, or define it explicitly:
    notification_preferences: Optional[NotificationPreferences] = None

    def __init__(self, **data):
        super().__init__(**data)
        self.notification_preferences = NotificationPreferences(
            email=getattr(self, 'notify_email', True),
            sms=getattr(self, 'notify_sms', False),
            push=getattr(self, 'notify_push', True)
        )

# Properties stored in DB
class UserInDB(UserInDBBase):
    password_hash: str
