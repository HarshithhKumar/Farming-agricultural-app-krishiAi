FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends libgomp1 \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --create-home --uid 10001 app

COPY --chown=app:app requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY --chown=app:app . .
RUN mkdir -p instance uploads static/generated \
    && chown -R app:app /app

USER app

ENV FLASK_HOST=0.0.0.0 \
    PORT=5001 \
    FLASK_DEBUG=false

EXPOSE 5001

CMD ["waitress-serve", "--listen=0.0.0.0:5001", "app:app"]
