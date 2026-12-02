Practice 11 - Deploying Your Application
Name: Isaiah-Taji (ITKO)

PLATFORM USED
Render (free tier, Web Service)

LIVE URL
[PASTE YOUR URL HERE, e.g. https://practice11-itko.onrender.com]

DEPLOYMENT PROCESS
1. Prepared the app: confirmed package.json has a start script
   ("start": "node server.js") and changed server.js to listen on
   process.env.PORT instead of a hard-coded port, since Render assigns
   the port at runtime.
2. Tested locally with "npm start" and opened http://localhost:3000.
3. Pushed the project to a GitHub repository:
      git init
      git add .
      git commit -m "Practice 11 deploy"
      git branch -M main
      git remote add origin <my repo URL>
      git push -u origin main
4. In the Render dashboard: New > Web Service > connected the GitHub repo.
5. Settings used:
      Runtime:        Node
      Build Command:  npm install
      Start Command:  npm start
      Instance Type:  Free
6. Clicked "Deploy Web Service" and watched the build logs until they
   showed "Server running on port ..." and the service was marked Live.
7. Opened the onrender.com URL in a browser and confirmed the home page
   and the /api/status route both load.

ISSUES ENCOUNTERED AND HOW I ADDRESSED THEM
- Port: the app originally used a fixed port. Hosting platforms set the
  port through an environment variable, so I changed it to
  process.env.PORT || 3000 so it works both on Render and locally.
- Slow first load: on the free tier, Render puts the service to sleep
  after inactivity, so the first request can take up to about a minute.
  Refreshing after the service woke up loaded the page normally.
- [ADD ANYTHING ELSE THAT ACTUALLY HAPPENED, OR DELETE THIS LINE]

PROOF OF DEPLOYMENT
See screenshot file: deployment_screenshot.png (shows the live app and URL).
