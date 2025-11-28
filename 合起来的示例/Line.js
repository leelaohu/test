class Line {
  constructor(options) {
    this.p = options.point;
    this.index = options.index;
  }
  isSelected() {
    return currentShape === this;
  }
  drawPoint() {
    if (!this.isSelected()) return;
    if (currentPoint !== null) {
      new Point(this.p.x, this.p.y).setActive(true).draw();
    } else {
      new Point(this.p.x, this.p.y).setActive(false).draw();
    }
  }
  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, this.p.y);
    ctx.lineTo(canvas.width, this.p.y);
    ctx.stroke();
    this.drawPoint();
    ctx.restore();
  }
  getNewOptions() {
    const options = {
      point: { x: this.p.x, y: this.p.y },
      type: "line",
      index: this.index,
    };
    return options;
  }
}
