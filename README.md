# LegalHelp Microservices Architecture

## 🏗️ Architecture Overview

This project is designed for a microservices architecture with the following services:

- **User Service** (Port 3001) - Currently implemented
- **API Gateway** (Port 8080) - Nginx reverse proxy
- **MongoDB** (Port 27017) - Shared database
- **Future Services** - Ready for expansion

## 🐳 Docker Setup

### Current Service Ports:
- **API Gateway**: `http://localhost:8080`
- **User Service Direct**: `http://localhost:3001` 
- **MongoDB**: `localhost:27017`

### Commands:

```bash
# Start all services
npm run docker:up

# Stop all services  
npm run docker:down

# View logs for user service only
npm run docker:logs

# View logs for all services
npm run docker:logs:all

# Restart user service
npm run docker:restart

# Clean up containers and volumes
npm run docker:clean
```

## 🔗 API Endpoints (via Gateway)

Access all services through the API Gateway at `http://localhost:8080`:

### User Service:
- `GET http://localhost:8080/api/v1/users` - Get all users
- `POST http://localhost:8080/api/v1/users` - Create user
- `GET http://localhost:8080/api/v1/users/health` - User service health

### Gateway:
- `GET http://localhost:8080/health` - Gateway health

## 📋 Testing with Postman

Use the API Gateway endpoints above for testing. The gateway handles:
- Load balancing
- CORS headers
- Request routing
- Health checks

## 🚀 Adding New Microservices

To add a new microservice:

1. **Create the service** in a separate directory
2. **Update docker-compose.yml**:
   ```yaml
   new-service:
     build: ../path-to-new-service
     container_name: legalhelp-new-service
     ports:
       - "3002:3000"
     networks:
       - legalhelp-network
   ```

3. **Update nginx.conf**:
   ```nginx
   upstream new-service {
       server new-service:3000;
   }
   
   location /api/v1/new-service {
       proxy_pass http://new-service;
       # ... proxy headers
   }
   ```

4. **Restart services**:
   ```bash
   npm run docker:down
   npm run docker:up
   ```

## 🔧 Environment Variables

- `.env` - Local development
- `.env.docker` - Docker environment
- Production variables should be set in deployment environment

## 📊 Monitoring

Each service includes:
- Health checks
- Container restart policies
- Structured logging
- Service labeling

## 🌐 Network

All services communicate through the `legalhelp-network` bridge network for:
- Service discovery
- Internal communication
- Isolation from external networks
