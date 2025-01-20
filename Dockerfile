FROM nginx:1.26.2

# 타임존 설정
RUN ln -snf /usr/share/zoneinfo/Asia/Seoul /etc/localtime

# 패키지 설치
RUN apt-get update
RUN apt-get -y install logrotate cron

# nginx process의 권한을 root로 변경 (user nginx -> user root)
RUN sed -i 's/user\s*nginx/user root/' /etc/nginx/nginx.conf

# nginx 설정 복사
RUN rm /etc/nginx/conf.d/default.conf
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf

# nginx-logrotate 설정 복사
COPY ./nginx/logrotate.conf /home/logrotate.conf

# logrotate cron 파일 생성
RUN echo "0 0 * * * /usr/sbin/logrotate -v -f /home/logrotate.conf" > /etc/cron.d/logrotate-nginx
RUN chmod 0644 /etc/cron.d/logrotate-nginx

# crontab에 cron 등록
RUN crontab /etc/cron.d/logrotate-nginx

CMD ["sh", "-c", "cron && nginx -g 'daemon off;'"]