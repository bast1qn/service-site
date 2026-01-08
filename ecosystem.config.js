// PM2 Ecosystem Configuration for Next.js Production Deployment
// Install PM2: npm install -g pm2
// Start: pm2 start ecosystem.config.js
// Stop: pm2 stop bastian-website
// Restart: pm2 restart bastian-website
// Logs: pm2 logs bastian-website

module.exports = {
  apps: [{
    name: 'bastian-website',
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
  }],
};
