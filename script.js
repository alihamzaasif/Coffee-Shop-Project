// Testimonials array
const testimonials = [
  "Java Brew is my go-to coffee spot!",
  "Best latte art in town!",
  "Love the cozy vibes and friendly staff.",
  "Incredible cold brews every summer!"
];

let index = 0;

// Change testimonial text every few seconds
function updateTestimonial() {
  index = (index + 1) % testimonials.length;
  document.getElementById("testimonialText").textContent = testimonials[index];
}
setInterval(updateTestimonial, 3000); // Change every 3 seconds


