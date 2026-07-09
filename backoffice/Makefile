include .env

export $(shell sed 's/=.*//' .env)

ifndef TAG
TAG := latest
endif

ifndef ENV
ENV := dev
endif

EXTERNAL_PORT := 4040
INTERNAL_PORT := 80

ifeq (,$(filter $(ENV),test dev))
COMPOSE_FILE_PATH := -f docker-compose-dev.yml
endif

all:
	$(info Make: All for one.)
	@make -s docker-build
	@make -s docker-run

docker-build:
	$(info Make: Starting "$(ENV)" environment containers.)
	npm run build
	@docker build -t $(DOCKER_IMAGE_NAME) -f .cicd/build/Dockerfile .

docker-run:
	@docker run -it -d -p $(EXTERNAL_PORT):$(INTERNAL_PORT) --env-file=.env --rm --name $(DOCKER_CONTAINER_NAME) $(DOCKER_IMAGE_NAME)

docker-exec:
	@docker exec -it $(DOCKER_CONTAINER_NAME) sh

compose-build:
	@TAG=$(TAG) docker-compose build --no-cache

compose-start:
	$(info Make: Starting "$(ENV)" environment containers.)
	@TAG=$(TAG) docker-compose $(COMPOSE_FILE_PATH) up -d
	$(info Make: http://127.0.0.1:$(EXTERNAL_PORT))
