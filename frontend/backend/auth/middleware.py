from fastapi import Request, HTTPException, status  
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials  
from .jwt_utils import verify_token  
  
security = HTTPBearer()  
  
async def jwt_bearer(request: Request):  
    credentials: HTTPAuthorizationCredentials = await security(request)  
    if credentials:  
        if not credentials.scheme == "Bearer":  
            raise HTTPException(  
                status_code=status.HTTP_403_FORBIDDEN,  
                detail="Invalid authentication scheme."  
            )  
        token = credentials.credentials  
        decoded_token = verify_token(token)  
        if decoded_token is None:  
            raise HTTPException(  
                status_code=status.HTTP_403_FORBIDDEN,  
                detail="Invalid token or expired token."  
            )  
        return decoded_token  
    else:  
        raise HTTPException(  
            status_code=status.HTTP_403_FORBIDDEN,  
            detail="Provide an authorization token."  
        ) 
