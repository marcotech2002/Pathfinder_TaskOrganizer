from pydantic import BaseModel, ConfigDict


class LoginRequest(BaseModel):
    """
    Class to represent a login request
    """
    username: str
    password: str

    model_config = ConfigDict(extra="forbid")


class UserCreateRequest(BaseModel):
    """
    Class to represent a user creation request
    """
    name: str
    username: str
    password: str

    model_config = ConfigDict(extra="forbid")


class UserResponse(BaseModel):
    """
    Class to represent a user response
    """
    id: int
    name: str
    username: str
