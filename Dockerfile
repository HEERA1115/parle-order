FROM nginx:alpine
  COPY index.html /usr/share/nginx/html/index.html
  COPY script.js /usr/share/nginx/htm/script.js
  RUN sed -i 's/listen 80; /listen 3000;/' /etc/nginx/conf.d/default.conf
  EXPOSE 3000 
  CMD ["nginx,"-g","daemon off;"]
