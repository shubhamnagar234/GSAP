// GSAP without Timeline
gsap.to("#box1", {
  x: 1200,
  rotate: 360,
  duration: 1.5,
  delay: 1,
});

gsap.to("#box2", {
  x: 1200,
  backgroundColor: "yellow",
  duration: 1.5,
  delay: 2.5,
});

gsap.to("#box3", {
  x: 1200,
  scale: 0.5,
  duration: 1.5,
  delay: 4,
});
