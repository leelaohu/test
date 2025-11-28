class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.isOn = false;
  }
  setActive(val) {
    this.isOn = val;
    return this;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, radius, 0, 2 * Math.PI);
    ctx.fill();

    if (this.isOn) {
      ctx.save();
      ctx.fillStyle = rgbaVal;
      ctx.arc(this.x, this.y, radius * 1.5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
  }
}
