# 1. base image -> Nginx 이미지 사용
FROM nginx:alpine

# 2. 기존 html 파일 제거->리액트 index.html 파일 교환
RUN rm -rf /usr/share/nginx/html/*

# 3. React build 폴더를 nginx로 복사
COPY build /usr/share/nginx/html

# 4. 포트 설정
EXPOSE 80

# 5. nginx 실행
CMD [ "nginx", "-g", "daemon off;" ]