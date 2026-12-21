self.addEventListener('push', function(event) {
    const data = event.data?.json() || {};
  
    const title = data.title || "Plant Pal 🌿";
    const options = {
      body: data.body || "You have a new plant alert!",
      icon: "/icon.png" // optional app icon if you have one
    };
  
    event.waitUntil(
      self.registration.showNotification(title, options)
    );
  });
  