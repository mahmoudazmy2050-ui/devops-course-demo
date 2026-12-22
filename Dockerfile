FROM alpine:3.20
RUN echo "built in the GitHub runner" > /app.txt
CMD ["cat", "/app.txt"]
