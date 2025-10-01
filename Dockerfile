FROM nginx:1.29.0

RUN ln -snf /usr/share/zoneinfo/Asia/Seoul /etc/localtime

RUN apt-get update
RUN apt-get -y install logrotate cron
RUN apt-get -y install gettext-base

COPY ./nginx /home/templates
COPY entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]