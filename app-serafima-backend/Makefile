include backend/.env

export POSTGRES_USER
export POSTGRES_PASSWORD
export POSTGRES_DB
export POSTGRES_HOST
export MDM__DB_HOST
export MDM__DB_PORT
export MDM__DB_NAME
export MDM__DB_USER
export MDM__DB_PASSWORD


upgrade: build down up

build:
	docker compose build

up:
	docker compose up -d

down:
	docker compose down

migrate:
	docker exec serafima-backend alembic upgrade head

init_pg_fdw:
	sh ./backend/init_pg_fdw.sh
