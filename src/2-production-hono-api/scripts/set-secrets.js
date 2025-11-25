const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
  console.log('🔐 Secret Management Tool\n');
  
  const deployment = await question('Deploy to (1) Docker or (2) Workers? ');
  
  if (deployment === '1') {
    console.log('\n📦 Docker Deployment');
    console.log('Secrets should be set in your .env.production file');
    console.log('Example: DATABASE_URL=postgresql://...');
    console.log('\nFor Docker Swarm/Kubernetes, use their secret management:');
    console.log('- Docker: docker secret create');
    console.log('- Kubernetes: kubectl create secret');
  } else if (deployment === '2') {
    console.log('\n☁️  Cloudflare Workers Deployment');
    const environment = await question('Environment (development/staging/production)? ');
    
    const secrets = ['JWT_SECRET', 'DATABASE_URL'];
    
    for (const secret of secrets) {
      const value = await question(`Enter ${secret}: `);
      if (value) {
        try {
          execSync(`wrangler secret put ${secret} --env ${environment}`, {
            input: value,
            stdio: ['pipe', 'inherit', 'inherit']
          });
          console.log(`✅ ${secret} set successfully`);
        } catch (error) {
          console.error(`❌ Failed to set ${secret}`);
        }
      }
    }
  }
  
  rl.close();
}

main();