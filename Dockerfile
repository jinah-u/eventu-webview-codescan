FROM nginx:1.26.1

RUN rm /etc/nginx/conf.d/default.conf

COPY ./nginx.conf /etc/nginx/conf.d/default.conf

COPY ./build /usr/share/nginx/html

# logrotate 설치
RUN apt-get update && apt-get install -y apt-transport-https && apt-get install -y  logrotate
# RUN apk add --no-cache logrotate

RUN apt-get update && apt-get install -y cron

# logrotate 설정 파일 복사
COPY logrotate.conf /etc/logrotate.d/nginx

# logrotate 실행
CMD ["sh", "-c", "cron && nginx -g 'daemon off;'"]
