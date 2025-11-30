# 🚀 Deployment Guide

## Quick Start (Local Development)

### Prerequisites
- Node.js v16+
- MongoDB (running locally or MongoDB Atlas)
- Git

### Setup Steps

1. **Install Dependencies**
```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

2. **Configure Environment**
```bash
# server/.env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance_system
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

3. **Seed Database**
```bash
cd server
npm run seed
```

4. **Start Servers**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

5. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## 🌐 Production Deployment

### Option 1: Heroku + MongoDB Atlas

#### Backend (Heroku)
```bash
# Install Heroku CLI
heroku login
heroku create your-app-name-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_production_secret
heroku config:set NODE_ENV=production

# Deploy
git subtree push --prefix server heroku main
```

#### Frontend (Vercel/Netlify)
```bash
# Build
cd client
npm run build

# Deploy to Vercel
vercel --prod

# Or Netlify
netlify deploy --prod --dir=dist
```

### Option 2: AWS (EC2 + S3)

#### Backend on EC2
```bash
# SSH into EC2
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone your-repo
cd server
npm install
npm install -g pm2

# Start with PM2
pm2 start src/server.js --name attendance-api
pm2 startup
pm2 save
```

#### Frontend on S3 + CloudFront
```bash
# Build
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Option 3: Docker

#### Dockerfile (Backend)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### Dockerfile (Frontend)
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  backend:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/attendance_system
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongodb

  frontend:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongo-data:
```

---

## 🔒 Security Checklist

### Before Production
- [ ] Change JWT_SECRET to strong random string
- [ ] Use HTTPS for all connections
- [ ] Enable CORS only for your domain
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Add helmet.js for security headers
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up backup strategy
- [ ] Configure firewall rules
- [ ] Use strong passwords
- [ ] Enable 2FA for admin accounts

### Environment Variables (Production)
```env
# Backend
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/attendance
JWT_SECRET=super_secure_random_string_min_32_chars
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com

# Frontend
VITE_API_URL=https://your-api-domain.com/api
```

---

## 📊 Monitoring & Maintenance

### Recommended Tools
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, LogRocket
- **Analytics**: Google Analytics, Mixpanel
- **Performance**: New Relic, DataDog
- **Logs**: Papertrail, Loggly

### Health Checks
```javascript
// Add to server/src/app.js
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd server && npm install
          cd ../client && npm install
      
      - name: Run tests
        run: |
          cd server && npm test
          cd ../client && npm test
      
      - name: Build
        run: cd client && npm run build
      
      - name: Deploy
        run: |
          # Your deployment commands
```

---

## 📱 Mobile App (Optional)

### React Native Setup
```bash
npx react-native init AttendanceApp
# Copy API calls from client/src/api
# Adapt UI components for mobile
```

---

## 🎯 Performance Optimization

### Backend
- Enable gzip compression
- Use Redis for caching
- Optimize database queries
- Add database indexes
- Use CDN for static assets

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Bundle size analysis
- Service workers for PWA

---

## 📞 Support & Troubleshooting

### Common Issues

**MongoDB Connection Failed**
- Check MongoDB is running
- Verify connection string
- Check network/firewall

**CORS Errors**
- Add frontend URL to CORS whitelist
- Check API endpoint URLs

**JWT Token Invalid**
- Clear localStorage
- Check JWT_SECRET matches
- Verify token expiration

---

## 📝 Backup Strategy

### Database Backup
```bash
# Automated daily backup
mongodump --uri="mongodb://localhost:27017/attendance_system" --out=/backups/$(date +%Y%m%d)

# Restore
mongorestore --uri="mongodb://localhost:27017/attendance_system" /backups/20231201
```

---

**Need help? Create an issue on GitHub or contact support.**
