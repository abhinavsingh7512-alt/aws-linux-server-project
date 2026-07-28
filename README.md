# ☁️ CloudOps Dashboard | AWS EC2 • Docker • Nginx • GitHub Actions CI/CD

A modern **CloudOps Dashboard** deployed on **AWS EC2** using **Amazon Linux 2023**, **Docker**, **Nginx Reverse Proxy**, and **GitHub Actions CI/CD**.

This project demonstrates real-world **Cloud Computing**, **Linux Administration**, **Containerization**, and **DevOps Automation** by automatically deploying every code change from GitHub to an AWS EC2 instance.

---

# 🚀 Project Highlights

- 🌐 Hosted on AWS EC2
- 🐧 Amazon Linux 2023
- 🐳 Docker Containerization
- ⚡ Nginx Reverse Proxy
- 🔄 GitHub Actions CI/CD Pipeline
- 🚀 Automatic Deployment
- 🔐 SSH-Based Secure Deployment
- 📊 Live Cloud Monitoring Dashboard
- 🕒 Real-Time Digital Clock
- 💾 CPU, RAM & Disk Usage Simulation
- 🎨 Modern Responsive UI
- ✨ Glassmorphism Design
- 💻 Linux Terminal Section
- 📱 Mobile-Friendly Design

---

# 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 5

### Cloud
- AWS EC2
- Amazon Linux 2023
- Nginx

### DevOps
- Docker
- Git
- GitHub
- GitHub Actions
- CI/CD
- SSH

---

# 🏗️ Architecture

```text
               Developer
                   │
            git add / commit / push
                   │
                   ▼
           GitHub Repository
                   │
                   ▼
        GitHub Actions Workflow
                   │
          Secure SSH Connection
                   │
                   ▼
             AWS EC2 Instance
                   │
          Docker Container
                   │
        Nginx Reverse Proxy
                   │
                   ▼
          CloudOps Dashboard
```

---

# 📂 Project Structure

```text
aws-linux-server-project/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── Dockerfile
├── .dockerignore
├── index.html
├── style.css
├── script.js
├── README.md
```

---

# ⚙️ Features

### Cloud Deployment
- AWS EC2 Hosting
- Amazon Linux 2023
- Nginx Web Server
- Public Web Access

### DevOps
- Docker Containerization
- Git Version Control
- GitHub Repository
- GitHub Actions Automation
- Automatic CI/CD Deployment

### Dashboard
- Live Monitoring Dashboard
- Digital Clock
- CPU Usage Simulation
- RAM Usage Simulation
- Disk Usage Simulation
- Interactive UI
- Responsive Design
- Smooth Animations

---

# 🚀 CI/CD Workflow

Whenever new code is pushed to the **main** branch:

1. Developer pushes code to GitHub.
2. GitHub Actions workflow starts automatically.
3. GitHub securely connects to AWS EC2 using SSH.
4. Latest project changes are pulled.
5. Docker image is rebuilt.
6. Existing Docker container is replaced.
7. Nginx serves the updated application.

---

# 💻 Local Installation

Clone the repository:

```bash
git clone https://github.com/abhinavsingh7512-alt/aws-linux-server-project.git
```

Navigate to the project folder:

```bash
cd aws-linux-server-project
```

Run locally:

```bash
start index.html
```

Or simply open `index.html` in your browser.

---

# 🐳 Docker

Build Docker Image

```bash
docker build -t aws-linux-server-project .
```

Run Container

```bash
docker run -d -p 8080:80 --name aws-dashboard aws-linux-server-project
```

Open:

```text
http://localhost:8080
```

---

# ☁️ Deployment

Deployment Environment

- AWS EC2
- Amazon Linux 2023
- Docker
- Nginx Reverse Proxy
- GitHub Actions CI/CD

---

# 📸 Screenshots

> Screenshots of the homepage, dashboard, Docker deployment, and AWS architecture will be added here.

---

# 🏆 Skills Demonstrated

- AWS EC2
- Linux Administration
- Docker
- Nginx
- Git
- GitHub
- GitHub Actions
- CI/CD
- SSH
- HTML5
- CSS3
- JavaScript
- Responsive Web Design

---

# 🎯 Future Improvements

- HTTPS using Let's Encrypt
- Custom Domain
- Prometheus Monitoring
- Grafana Dashboard
- AWS CloudWatch Integration
- Docker Compose
- Kubernetes Deployment
- Terraform Infrastructure
- Auto Rollback Deployment
- Multi-Container Architecture

---

# 👨‍💻 Author

**Abhinav Singh**

🎓 B.E. Computer Science Engineering (CSE)

GitHub:
https://github.com/abhinavsingh7512-alt

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates further development.
