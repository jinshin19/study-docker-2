## Studying docker 2

### What I learned

- **March 16, 2026**
- I learned about `docker-compose.yaml`.
  - `version` - The version field tells Docker Compose which file format to use. e.g `version: 3.2`
  - `services` - To define the application build / that will run as docker containers. e.g `backend app`.
    - `build` - Build an image from docker file located to a specified host / directory. e.g **myBackendApp**
    - `container_name` - To specify the container name e.g `backend-container`.
    - `ports` - Used to map a port from your computer (host) to a port inside the container. `<host port> & <container port>` e.g `3001:3000`
    - `volumes` - Used to mount or share files between the host machine and the container, or between `<original host> & <container>` e.g `./currentDirectory:/containerDirectory`.
    - `docker compose up` - Starts and runs the services defined in docker-compose.yml.
    - `docker compose down` - Stops and removes the containers, networks, and resources created by docker compose up.
    - `docker compose ps -a` - Lists all containers in the Compose project, including stopped ones.
    - `docker compose start` - Starts existing stopped containers without recreating them.
    - `docker compose stop` - Stops running containers without removing them.
    - `docker compose up --build <service>` -Builds (or rebuilds) the image and starts the specified service.
    - `docker push <image>` - Uploads a locally built Docker image to a Docker Hub repository.
