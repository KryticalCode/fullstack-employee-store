# base image will be node.js for the backend  / apline being a lightweight version
FROM node:18-alpine

# WORKDIR similar to "cd" and mkdir in the terminal, it creates a directory and changes directory to it
# without it, docker would be in the root directory
# set the working directory inside the container
WORKDIR /app

# copy to current working directory (/app) , package*.json includes both package.json and package-lock.json that may exist
# this is good practice for caching dependencies / if package.json changes, it will rebuild the layer
# if changes are made to the application code, this checks if the dependencies have changed -> if not it will use the cached layer and skip npm install
COPY package*.json ./


# install dependencies if package.json or package-lock.json has changed -> skips if the cache comparison is true 
RUN npm install

# copy application code from the local backend directory into the container's current directory (/app)
# copy the rest of the application code
COPY . .

# does NOT automatically make this port accessible from outside the container
# it is purely for documentation purposes, to inform the user that the application runs on this port!!! (docker-compose.yml handles that)
# expose the port the app runs on
EXPOSE 4000

# docker will run this command when the container starts
# similar to typing "node server.js" in the terminal
# command to run the application
CMD ["node", "server.js"]

# server.js starts the Express server and listens on port 4000
