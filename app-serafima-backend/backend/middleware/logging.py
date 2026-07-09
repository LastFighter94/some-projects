import json
from contextlib import suppress
from time import monotonic
from uuid import uuid4

from fastapi import Request
from fastapi import Response
from fastapi.concurrency import iterate_in_threadpool
from loguru import logger
from starlette.middleware.base import BaseHTTPMiddleware


MAX_RESPONSE_BODY_SIZE = 5000


class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        request_start_time = monotonic()

        with logger.contextualize(request_id=uuid4().hex):
            request_logging_dict = await self._get_request_log(request)
            logger.bind(**request_logging_dict).info("Request to service")

            try:
                response: Response = await call_next(request)
            except Exception as exc:
                logger.bind(
                    path=request.url.path,
                    method=request.method,
                    reason=exc,
                    request_duration=monotonic() - request_start_time,
                ).exception("Unhandled exception")
                raise exc

            response_logging_dict = await self._get_response_log(request, response)
            logger.bind(
                request_duration=monotonic() - request_start_time,
                **response_logging_dict,
            ).info("Response from service")

            return response

    async def _get_request_log(self, request: Request) -> dict:
        path = request.url.path
        if request.query_params:
            path += f"?{request.query_params}"

        request_log = {
            "method": request.method,
            "path": path,
            "ip": request.client.host,
            "headers": dict(request.headers.items()),
        }

        try:
            body = await request.json()
            request_log["request_body"] = body
        except Exception:
            body = None

        return request_log

    async def _get_response_log(self, request: Request, response: Response) -> dict:
        response_body = await self._extract_response_body(response)

        response_log = {
            "path": request.url.path,
            "status_code": response.status_code,
            "body": response_body,
            "headers": dict(response.headers.items()),
        }

        return response_log

    async def _extract_response_body(self, response: Response) -> str | dict | None:
        response_body = [section async for section in response.body_iterator]

        if not response_body:
            return None

        response.body_iterator = iterate_in_threadpool(iter(response_body))

        try:
            response_body = response_body[0].decode()
        except UnicodeDecodeError:
            return None

        if len(response_body) > MAX_RESPONSE_BODY_SIZE:
            response_body = response_body[:MAX_RESPONSE_BODY_SIZE] + "...[truncated]"
            return response_body

        with suppress(json.JSONDecodeError):
            response_body = json.loads(response_body)

        return response_body
