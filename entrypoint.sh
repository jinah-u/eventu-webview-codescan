#!/bin/sh

if [ -z "$POD_NAME" ]; then
  echo "ERROR: POD_NAME 환경 변수가 설정되지 않았습니다."
  exit 1
fi

export POD_IDENTIFIER=$(echo "$POD_NAME" | tail -c 16)


# generate conf from template
envsubst '${POD_IDENTIFIER}' < /home/templates/nginx.conf.template > /home/templates/nginx.conf
envsubst '${POD_IDENTIFIER}' < /home/templates/logrotate.conf.template > /home/templates/logrotate.conf

# setup nginx configuration
rm /etc/nginx/nginx.conf
cp /home/templates/nginx.conf /etc/nginx/nginx.conf

# setup logrotate & cron configuration
echo "0 0 * * * /usr/sbin/logrotate -v -f /home/templates/logrotate.conf" > /etc/cron.d/logrotate-nginx
chmod 0644 /etc/cron.d/logrotate-nginx
crontab /etc/cron.d/logrotate-nginx

# run
cron && nginx -g 'daemon off;'