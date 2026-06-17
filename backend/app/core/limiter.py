import time
from typing import Dict, List
from fastapi import Request, HTTPException, status

# In-memory storage for client IPs and timestamps
# Structure: { ip: [timestamp1, timestamp2, ...] }
_rate_limit_records: Dict[str, List[float]] = {}

LIMIT_WINDOW_SECONDS = 60
MAX_REQUESTS_PER_WINDOW = 15

def check_rate_limit(request: Request):
    """
    Dependency check that limits requests per IP address.
    """
    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    
    # Initialize list if IP hasn't visited
    if client_ip not in _rate_limit_records:
        _rate_limit_records[client_ip] = []
        
    # Filter out timestamps outside the sliding window
    timestamps = _rate_limit_records[client_ip]
    active_timestamps = [t for t in timestamps if now - t < LIMIT_WINDOW_SECONDS]
    _rate_limit_records[client_ip] = active_timestamps
    
    # Check limit
    if len(active_timestamps) >= MAX_REQUESTS_PER_WINDOW:
        # Calculate time remaining for cooldown
        time_remaining = int(LIMIT_WINDOW_SECONDS - (now - active_timestamps[0]))
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail={
                "error": True,
                "code": "RATE_LIMIT_EXCEEDED",
                "message": f"Too many requests. Please wait {time_remaining} seconds before requesting again."
            }
        )
        
    # Log current request
    _rate_limit_records[client_ip].append(now)
