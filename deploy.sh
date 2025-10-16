#!/bin/bash

# Mefion Website Deploy Script
# Builds and deploys to production server

echo "🚀 Starting Mefion deployment..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Server configuration
SERVER="31.7.7.98"
USER="mefionnl"
REMOTE_PATH="~/public_html"
PASSWORD="Kjkszpj.1"

# Step 1: Build
echo -e "${BLUE}📦 Building production bundle...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${NC}"
echo ""

# Step 2: Clear remote directory (except .htaccess and cgi-bin)
echo -e "${BLUE}🗑️  Clearing remote directory...${NC}"
sshpass -p "$PASSWORD" ssh ${USER}@${SERVER} "cd public_html && find . -mindepth 1 ! -name '.htaccess' ! -name 'cgi-bin' ! -path './cgi-bin/*' -delete"

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Failed to clear remote directory${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Remote directory cleared${NC}"
echo ""

# Step 3: Upload files
echo -e "${BLUE}📤 Uploading files to server...${NC}"
sshpass -p "$PASSWORD" scp -r dist/* ${USER}@${SERVER}:${REMOTE_PATH}/

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Upload failed!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Files uploaded successfully${NC}"
echo ""

# Step 4: Verify deployment
echo -e "${BLUE}🔍 Verifying deployment...${NC}"
sshpass -p "$PASSWORD" ssh ${USER}@${SERVER} "ls -lh public_html/ | head -10"

echo ""
echo -e "${GREEN}✨ Deployment completed successfully!${NC}"
echo ""
echo -e "🌐 Website: ${BLUE}http://mefion.capaxx.dev${NC}"
echo ""

