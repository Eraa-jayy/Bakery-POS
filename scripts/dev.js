const { spawn, exec } = require("child_process");

console.log("🚀 Starting Bakery POS Development Server...");

// Start the next dev server as a child process
const devProcess = spawn("npx", ["next", "dev"], {
  shell: true,
  stdio: "inherit"
});

// Wait 2 seconds for Next.js to initialize, then automatically launch the browser
setTimeout(() => {
  const url = "http://localhost:3000/dashboard";
  console.log(`\n✨ Automatically launching browser to: ${url}\n`);

  const startCmd = process.platform === "darwin" ? "open" :
                   process.platform === "win32" ? "start" :
                   "xdg-open";

  // Execute the OS shell start command
  exec(`${startCmd} ${url}`, (err) => {
    if (err) {
      console.error("Failed to automatically open browser:", err.message);
    }
  });
}, 2000);
