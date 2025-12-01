.PHONY: up start

up:
	docker-compose up -d postgres redis
	@echo "Redis and PostgreSQL started on ports 5432 and 6379"
	@echo "PostgreSQL: localhost:5432 (user: postgres, password: password)"
	@echo "Redis: localhost:6379"

down:
	docker-compose down
	@echo "All services stopped"

status:
	@echo "Checking services status..."
	@docker-compose ps
	@echo ""
	@echo "📈 Checking API health..."
	@curl -s http://localhost:3000/health | jq . 2>/dev/null || echo "API is not running"

help:
	@echo "Available commands:"
	@echo "  make up      - Start Redis and PostgreSQL"
	@echo "  make start   - Start the project (npm run dev)"
	@echo "  make down    - Stop all services"
	@echo "  make status  - Check services status"
	@echo "  make help    - Show this help"