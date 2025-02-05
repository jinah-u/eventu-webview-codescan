#!/bin/sh

if [ -z "$POD_UID" ]; then
  echo "ERROR: POD_UID 환경 변수가 설정되지 않았습니다."
  exit 1
fi

# generate conf from template
envsubst '${POD_UID}' < /home/templates/nginx.conf.template > /home/templates/nginx.conf
envsubst '${POD_UID}' < /home/templates/logrotate.conf.template > /home/templates/logrotate.conf

# setup nginx configuration
rm /etc/nginx/nginx.conf
cp /home/templates/nginx.conf /etc/nginx/nginx.conf

# setup logrotate & cron configuration
echo "0 0 * * * /usr/sbin/logrotate -v -f /home/templates/logrotate.conf" > /etc/cron.d/logrotate-nginx
chmod 0644 /etc/cron.d/logrotate-nginx
crontab /etc/cron.d/logrotate-nginx

# run
cron && nginx -g 'daemon off;'