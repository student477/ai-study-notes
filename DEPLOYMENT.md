# Deployment Guide for AI Study Notes Generator

## 🚀 Deployment Options

### Option 1: Deploy to Heroku

#### Backend Deployment:

1. Create a Heroku account and install Heroku CLI
2. Navigate to backend directory:
   ```bash
   cd backend
   heroku create your-app-name
   ```

3. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set OPENAI_API_KEY=your_openai_key
   heroku config:set FRONTEND_URL=your_frontend_url
   ```

4. Deploy:
   ```bash
   git push heroku main
   ```

#### Frontend Deployment:

1. Update `REACT_APP_API_URL` in frontend `.env` to your backend URL
2. Navigate to frontend directory:
   ```bash
   cd frontend
   heroku create your-frontend-app-name
   ```

3. Deploy:
   ```bash
   git push heroku main
   ```

### Option 2: Deploy with Railway.app

1. Visit https://railway.app and sign up
2. Create a new project and select "Deploy from GitHub"
3. Connect your repository
4. Add services:
   - MongoDB (from marketplace)
   - Backend (Node.js)
   - Frontend (Node.js)

5. Configure environment variables for each service
6. Railway will automatically deploy on push to main

### Option 3: Deploy with Vercel (Frontend) + Render (Backend)

#### Backend on Render:

1. Visit https://render.com and sign up
2. Create New → Web Service
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: Add all .env variables
5. Deploy

#### Frontend on Vercel:

1. Visit https://vercel.com and sign up
2. Import your repository
3. Configure:
   - Framework: React
   - Environment Variables:
     - REACT_APP_API_URL=your_backend_url
4. Deploy

### Option 4: Docker & Docker Compose

#### Using Docker Compose (Recommended for local testing):

```bash
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Backend on port 5000
- Frontend on port 3000

#### Push to Docker Hub:

```bash
docker login
docker build -t your-username/ai-study-notes-backend -f backend/Dockerfile .
docker build -t your-username/ai-study-notes-frontend -f frontend/Dockerfile .
docker push your-username/ai-study-notes-backend
docker push your-username/ai-study-notes-frontend
```

### Option 5: Deploy on AWS

#### Using Elastic Beanstalk:

1. Install AWS CLI and configure credentials
2. For backend:
   ```bash
   cd backend
   eb init -p node.js-18 ai-study-notes-api
   eb create ai-study-notes-api-env
   eb deploy
   ```

3. For frontend (S3 + CloudFront):
   ```bash
   cd frontend
   npm run build
   aws s3 sync build/ s3://your-bucket-name/
   ```

### Option 6: Deploy on DigitalOcean App Platform

1. Connect your GitHub repository to DigitalOcean
2. Create an app and configure:
   - Backend service (Node.js runtime)
   - Frontend service (Node.js runtime)
   - Database component (MongoDB)

3. Add environment variables
4. Deploy

## Environment Variables Checklist

Before deployment, ensure you have:

- ✅ MongoDB connection string
- ✅ JWT secret key (generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- ✅ OpenAI API key
- ✅ Frontend URL set correctly in backend
- ✅ Backend URL set correctly in frontend

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml` to enable automatic deployment:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Heroku
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
        run: |
          git remote add heroku https://git.heroku.com/your-app.git
          git push heroku main
```

## Monitoring & Maintenance

- Monitor error logs regularly
- Set up email alerts for crashes
- Regular database backups
- Keep dependencies updated
- Monitor API usage and rate limits

## Troubleshooting

### CORS Issues
- Ensure FRONTEND_URL is correctly set in backend
- Check axios baseURL in frontend

### Database Connection Issues
- Verify MongoDB connection string
- Ensure IP whitelist on MongoDB Atlas
- Check database credentials

### API Not Responding
- Check backend logs
- Verify environment variables are set
- Check network connectivity

## Performance Optimization

1. Enable gzip compression
2. Use CDN for frontend assets
3. Implement caching strategies
4. Optimize database queries
5. Use environment-specific configs

## Security Considerations

- Use HTTPS only in production
- Rotate JWT secret regularly
- Implement rate limiting
- Use environment variables for secrets
- Enable CORS carefully
- Implement proper error handling

## Rollback Strategy

Keep previous versions deployable:
```bash
git tag v1.0.0
git push origin v1.0.0
```

Rollback if needed:
```bash
git checkout v1.0.0
git push -f origin main
```

---

For more help, refer to individual service documentation.
