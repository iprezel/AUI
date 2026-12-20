FROM nginx:1.31.11

ENV API_URL=http://localhost:8080/api

EXPOSE 80

ADD dist/food-frontend/browser /usr/share/nginx/html/
ADD docker/etc/nginx/templates/ /etc/nginx/templates/
