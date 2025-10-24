const fs = require('fs');
const { execSync } = require('child_process');

console.log('🚀 Setting up GreenNest React App...');

const packageJson = {
  name: "greennest",
  version: "0.1.0",
  private: true,
  dependencies: {
    "@testing-library/jest-dom": "^5.16.4",
    "@testing-library/react": "^13.3.0",
    "@testing-library/user-event": "^13.5.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "react-router-dom": "^6.3.0",
    "firebase": "^9.22.0",
    "tailwindcss": "^3.1.0",
    "autoprefixer": "^10.4.7",
    "postcss": "^8.4.14",
    "@tailwindcss/forms": "^0.5.3",
    "web-vitals": "^2.1.4"
  },
  scripts: {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
};

fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));
console.log('✅ package.json created');

console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.log('❌ Error installing dependencies. Trying with --force...');
  execSync('npm install --force', { stdio: 'inherit' });
}

console.log('🎉 Setup complete! Run: npm start');