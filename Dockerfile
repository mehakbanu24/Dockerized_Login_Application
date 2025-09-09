# Dockerfile - static site served by nginx
FROM nginx:alpine

# Remove default conf (optional) and copy site
RUN rm -rf /usr/share/nginx/html/*

# Copy everything in repo (index.html, styles, script.js and knightbite folder)
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 83

# Run nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
