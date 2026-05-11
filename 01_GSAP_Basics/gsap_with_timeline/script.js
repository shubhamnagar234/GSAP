// GSAP with Timeline
const tl = gsap.timeline();
tl.to("#box1", {
  x: 1200,
  rotate: 360,
  duration: 1.5,
  delay: 1,
});
tl.to("#box2", {
  x: 1200,
  backgroundColor: "yellow",
  duration: 1.5,
});
tl.to("#box3", {
  x: 1200,
  scale: 0.5,
  duration: 1.5,
});