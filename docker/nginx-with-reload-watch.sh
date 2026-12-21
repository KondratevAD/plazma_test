#!/bin/sh
set -eu

/usr/local/bin/tls-bootstrap.sh

(
    while true; do
        if [ -f /etc/letsencrypt/.reload-nginx ]; then
            rm -f /etc/letsencrypt/.reload-nginx
            nginx -s reload
        fi
        sleep 10
    done
) &

exec nginx -g "daemon off;"
