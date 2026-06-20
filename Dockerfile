# Use the latest GCC image as the base
FROM gcc:latest

RUN apt-get update && apt-get install -y cmake

WORKDIR /app
COPY . .

RUN mkdir -p build && cd build && cmake .. && make

WORKDIR /app/build

ENTRYPOINT ["./give_byte"]