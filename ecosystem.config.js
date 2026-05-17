module.exports = {
  apps: [
    {
      name: "token-monitoring",
      script: "pnpm",
      args: "start",
      cwd: __dirname,
      watch: false,
      env: {
        NODE_ENV: "production",
        PORT: 4000,
      },
    },
  ],
};
