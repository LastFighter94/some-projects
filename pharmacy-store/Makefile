include .env

export $(shell sed 's/=.*//' .env)

ifndef TAG
TAG := latest
endif

ifndef ENV
ENV := dev
endif

all:
	$(info Make: All for one.)
	@make -s project-build
	@make -s compose-build
	@make -s compose-start

docker-exec-nuxt:
	@docker exec -it $(DOCKER_CONTAINER_NAME)-366-nuxt sh

docker-exec-nginx:
	@docker exec -it $(DOCKER_CONTAINER_NAME)-366-nginx sh

project-build:
	@npm install
	@npm run build

compose-build:
	@TAG=$(TAG) docker compose -f docker-compose-local-366.yml --env-file .env build --no-cache

compose-start:
	@docker network create "custom_network" || true
	$(info Make: Starting "$(ENV)" environment containers.)
	@TAG=$(TAG) docker compose -f docker-compose-366.yml --env-file .env up -d
	$(info Make: http://127.0.0.1:$(EXTERNAL_PORT))
