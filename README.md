# EC2 Todo App

A simple Node.js Todo application with CRUD operations ready for AWS EC2 deployment.

## Features

- ✅ Create todos with title and description
- ✅ Read/list all todos
- ✅ Update todos (edit title, description, toggle completion)
- ✅ Delete todos
- ✅ Statistics dashboard (total, completed, pending)
- ✅ Beautiful UI with gradient design

## Local Development

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Open http://localhost:3000 in your browser.

## Deployment to AWS EC2

### Step 1: Launch EC2 Instance
1. Go to AWS Console → EC2 → Launch Instance
2. Choose **Amazon Linux 2** or **Ubuntu Server**
3. Select instance type (t2.micro for free tier)
4. Create or select key pair (download .pem file)
5. Configure security group:
   - Add Rule: Custom TCP, Port 3000, Source 0.0.0.0/0

### Step 2: Connect to EC2

```bash
ssh -i your-key.pem ec2-user@your-ec2-public-ip
# For Ubuntu: ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

### Step 3: Install Node.js

```bash
# For Amazon Linux 2
curl -sL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# For Ubuntu
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 4: Deploy the App

```bash
# Clone or upload your app
git clone <your-repo> todo-app
cd todo-app

# Install dependencies
npm install

# Start the app
npm start
```

### Step 5: Access the App

```
http://your-ec2-public-ip:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |

### Example API Usage

```bash
# Create todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn AWS", "description": "Deploy app to EC2"}'

# Get all todos
curl http://localhost:3000/api/todos

# Update todo
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
completed": true}  -d '{"'

# Delete todo
curl -X DELETE http://localhost:3000/api/todos/1
```

## Production Tips

1. Use PM2 for   ```bash
 process management:
   sudo npm install -g pm2
   pm2 start server.js
   pm2 startup
   ```

2. Use Nginx as reverse proxy with SSL (optional)

3. Enable firewall:
   ```bash
   sudo firewall-cmd --permanent --add-port=3000/tcp
   sudo firewall-cmd --reload
   ```
