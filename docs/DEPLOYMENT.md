# Deployment Guide

Nexus26 is optimized for edge/serverless deployment out-of-the-box.

## Vercel Deployment
1. Connect the GitHub repository to Vercel.
2. Ensure the Framework Preset is set to **Next.js**.
3. Add the `AI_PROVIDER_KEY` to the Vercel Environment Variables.
4. Deploy.

## Docker Deployment (Custom Infrastructure)
A standard Next.js multi-stage Dockerfile can be utilized. Ensure the Node environment is set to `production` to benefit from turbopack and static chunk optimizations.

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build
...
```
