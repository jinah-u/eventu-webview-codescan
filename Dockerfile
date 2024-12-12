FROM nginx:1.26.2

RUN rm /etc/nginx/conf.d/default.conf

COPY ./nginx.conf /etc/nginx/conf.d/default.conf

COPY ./build /usr/share/nginx/html

COPY ./redirect.js /usr/share/nginx/html/static/js/redirect.js

CMD ["nginx", "-g", "daemon off;"]