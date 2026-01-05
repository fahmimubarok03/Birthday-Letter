# Use official lightweight nginx image
FROM nginx:alpine

# Copy static site into nginx html folder
COPY src/ /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Keep nginx running in the foreground
CMD ["nginx", "-g", "daemon off;"]
