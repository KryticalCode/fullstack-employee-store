# using Node.js 18 LTS as base image (same as backend for consistency)
FROM node:18-alpine

# WORKDIR creates the /app directory and sets it as working directory
# without it, docker would be in the root directory
WORKDIR /app

# copy package.json and package-lock.json (if available) for dependency caching
# this is done first to leverage Docker layer caching
# if dependencies unchanged -> npm install gets cached (fast!)
COPY package*.json ./

# install dependencies - gets cached if package*.json hasn't changed
RUN npm install

# copy all the React application source code from local react-app/ to container /app
# ...includes src/, public/, and other React project files
COPY . .

# expose port 3000 - used for documentation that the React dev server runs on this port
# does NOT automatically make port accessible (docker-compose.yml handles that)
EXPOSE 3000

# start the React development server when container starts
# array format ["program", "arg"] is preferred over string format
# this executes: npm start (starts React dev server with hot reload)
CMD ["npm", "start"]
