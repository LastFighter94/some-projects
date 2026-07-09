import httpx
from cachetools import TTLCache
from loguru import logger

from exceptions.api import AuthorizationError
from settings import config


public_key_cache = TTLCache(maxsize=1, ttl=60 * 10)


class AuthServiceClient:
    BASE_URL = config.AUTH.SECURITY_URL

    def __init__(self):
        self.client = httpx.Client(
            verify=False,
            base_url=self.BASE_URL,
            headers={"Content-Type": "application/json"},
        )

    def get_tokens_by_auth_code(self, auth_code: str) -> dict:
        data = {"grant_type": "code", "code": auth_code}
        return self._request("POST", "/v1/token", json=data)

    def get_tokens_by_refresh_token(self, refresh_token: str) -> dict:
        data = {"grant_type": "token", "refresh_token": refresh_token}
        return self._request("POST", "/v1/token", json=data)

    def get_auth_server_public_key(self) -> str:
        if "public_key" in public_key_cache:
            logger.debug("Returning cached public key")
            return public_key_cache["public_key"]

        response_data = self._request("GET", "/v1/key")
        public_key = response_data["public_key"]
        public_key_cache["public_key"] = public_key
        return public_key

    def close(self):
        self.client.close()

    def _request(self, method, url, **kwargs) -> dict:
        self._log_request(method, url, kwargs.get("params"), kwargs.get("json"))

        try:
            response = self.client.request(method, url, **kwargs)
            response.raise_for_status()
        except httpx.HTTPStatusError as exc:
            logger.bind(
                endpoint=str(response.url),
                status_code=response.status_code,
                error=str(exc),
                response_content=response.text,
            ).error("Auth service error")

            raise AuthorizationError(f"Authorization failed: {exc}")

        self._log_response(response)
        return response.json()

    def _log_request(self, method, url, params=None, data=None):
        logger.bind(
            method=method,
            url=url,
            params=params,
            data=data,
        ).info("Sending request")

    def _log_response(self, response):
        logger.bind(
            endpoint=str(response.url),
            status_code=response.status_code,
            response_content=response.text,
        ).info("Received response")

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.close()
