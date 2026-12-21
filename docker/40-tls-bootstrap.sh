#!/bin/sh
set -eu

DOMAIN="diggaret.ru"
LIVE_DIR="/etc/letsencrypt/live/$DOMAIN"

if [ ! -s "$LIVE_DIR/fullchain.pem" ] || [ ! -s "$LIVE_DIR/privkey.pem" ]; then
    mkdir -p "$LIVE_DIR"
    openssl req -x509 -nodes -newkey rsa:2048 -days 2 \
        -keyout "$LIVE_DIR/privkey.pem" \
        -out "$LIVE_DIR/fullchain.pem" \
        -subj "/CN=$DOMAIN" >/dev/null 2>&1
    touch "$LIVE_DIR/.self-signed"
fi
