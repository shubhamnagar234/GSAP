// gsap.to -> Animate from Intial Position to Final Position
gsap.to("#box1", {
  x: 1000,
  duration: 2,
  delay: 1,
  rotate: 360,
  backgroundColor: "blue",
  borderRadius: "50%",
  scale: 2,
});

// gsap.from -> Animate from Final Position to Intial Position
gsap.from("#box2", {
  x: 1000,
  duration: 2,
  delay: 1,
});
