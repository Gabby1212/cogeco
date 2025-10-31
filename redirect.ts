// redirect.ts

// Define the redirect URL
const redirectUrl = "https://indd.adobe.com/view/3050969e-c77f-4c8e-abd0-83679ceef36b"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
