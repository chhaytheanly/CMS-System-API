# Makefile

# Config
APP_NAME = ams-api
IMAGE_NAME = $(APP_NAME):latest
CONTAINER_NAME = $(APP_NAME)-container
PORT = 3000

# Build the Docker image
build:
	docker build -t $(IMAGE_NAME) .

# Run the container (detached, mapped port)
run:
	docker run -d \
		--name $(CONTAINER_NAME) \
		-p $(PORT):3000 \
		--env-file .env \
		$(IMAGE_NAME)

# Stop the container
stop:
	docker stop $(CONTAINER_NAME) || true
	docker rm $(CONTAINER_NAME) || true

# Rebuild and run (force rebuild)
rebuild: stop build run

# View container logs
logs:
	docker logs -f $(CONTAINER_NAME)

# Enter container shell
shell:
	docker exec -it $(CONTAINER_NAME) sh

# Remove all images (use carefully!)
clean:
	docker rm -f $(CONTAINER_NAME) || true
	docker rmi -f $(IMAGE_NAME) || true

.PHONY: build run stop rebuild logs shell clean