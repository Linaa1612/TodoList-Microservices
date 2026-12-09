# Orcherstre tous les cnteneurs et le réseau

FROM nginx:alpine

# Copie la configuration Nginx, le script JWT et la clé publique
COPY nginx.conf /etc/nginx/nginx.conf
COPY jwt.js /etc/nginx/jwt.js
COPY keys/public.pem /etc/nginx/keys/public.pem

EXPOSE 80