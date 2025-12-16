const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Configuration
const SERVER_SCRIPT_PATH = path.join('api', 'server.js');

// Ensure the server script exists
if (!fileExists(path.resolve(__dirname, SERVER_SCRIPT_PATH))) {
    console.error(`Error: Server script not found at ${SERVER_SCRIPT_PATH}`);
    process.exit(1);
}

console.log('Starting Nova-47 Website...');

// Function to check if a file exists
function fileExists(filePath) {
    try {
        fs.accessSync(filePath, fs.constants.F_OK);
        return true;
    } catch (err) {
        return false;
    }
}

// Start the Node.js server
const serverProcess = spawn('node', [SERVER_SCRIPT_PATH], {
    stdio: 'pipe',
    detached: false
});

console.log(`Web server started (PID: ${serverProcess.pid})`);

// Handle server process output
serverProcess.stdout.on('data', (data) => {
    console.log(`[Server] ${data.toString().trim()}`);
});

serverProcess.stderr.on('data', (data) => {
    console.error(`[Server Error] ${data.toString().trim()}`);
});

serverProcess.on('close', (code) => {
    console.log(`Server process exited with code ${code}`);
    process.exit(code);
});

// Handle process termination
process.on('SIGINT', () => {
    console.log('Received SIGINT. Shutting down gracefully...');
    serverProcess.kill();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('Received SIGTERM. Shutting down gracefully...');
    serverProcess.kill();
    process.exit(0);
});

console.log('Server started successfully!');
console.log('Press Ctrl+C to stop the server.');