// Initialize map with some default coordinates
    const map = L.map('map').setView([0, 0], 13);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Add marker variable
    let marker = null;

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          console.log("Latitude:", lat, "Longitude:", lng);

          // Set map view to user location
          map.setView([lat, lng], 13);

          // Add marker
          marker = L.marker([lat, lng]).addTo(map)
            .bindPopup("You are here")
            .openPopup();
        },
        (error) => {
          console.error("Location error:", error);
        }
      );
    } else {
      console.log("Geolocation not supported");
    }