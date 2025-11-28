class Shape {
  constructor(options) {
    this.points = options.points;
    this.index = options.index;
  }
  isSelected() {
    return currentShape === this;
  }
  drawPoint() {
    if (!this.isSelected()) return;
    const points = Object.values(this.points);
    for (let i = 0; i < points.length; i++) {
      if (currentPoint === i) {
        new Point(points[i].x, points[i].y).setActive(true).draw();
      } else {
        new Point(points[i].x, points[i].y).setActive(false).draw();
      }
    }
  }
  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.points[0].x, this.points[0].y);
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i].x, this.points[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = rgbaVal;
    ctx.lineWidth = 2;
    ctx.fill();
    this.drawPoint();
    ctx.restore();
  }
  getNewOptions() {
    const options = {
      points: this.points,
      type: "shape",
      index: this.index,
    };
    return options;
  }
}
