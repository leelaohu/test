class DiagonalLine {
  constructor(options) {
    this.options = options;
    this.p1 = options.p1;
    this.p2 = options.p2;
    this.lineMode = options.lineMode;
    this.points = { p1: this.p1, p2: this.p2 };
    this.linePoint1 = this.p1;
    this.linePoint2 = this.p2;
    this.index = options.index;
  }
  getPoints() {
    if (this.lineMode === lineMode.straightLine) {
      const kb = getKB(this.p1, this.p2);
      const k = kb.k;
      const b = kb.b;
      const w = canvas.width;
      this.linePoint1 = { x: 0, y: b };
      this.linePoint2 = { x: w, y: k * w + b };
    }
    if (this.lineMode === lineMode.radial) {
      const kb = getKB(this.p1, this.p2);
      const k = kb.k;
      const b = kb.b;
      const w = canvas.width;
      this.linePoint1 = this.p1;
      if (this.p2.y >= this.p1.y && this.p2.x >= this.p1.x) {
        this.linePoint2 = { x: w, y: k * w + b };
      } else if (this.p2.y <= this.p1.y && this.p2.x >= this.p1.x) {
        this.linePoint2 = { x: w, y: k * w + b };
      } else {
        this.linePoint2 = { x: 0, y: b };
      }
    }
    if (this.lineMode === lineMode.lineSegment) {
      this.linePoint1 = this.p1;
      this.linePoint2 = this.p2;
    }
  }
  draw() {
    this.getPoints();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.linePoint1.x, this.linePoint1.y);
    ctx.lineTo(this.linePoint2.x, this.linePoint2.y);
    ctx.stroke();
    this.drawPoint();
    ctx.restore();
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
  getNewOptions() {
    const options = {
      p1: this.p1,
      p2: this.p2,
      lineMode: this.lineMode,
      type: "diagonalLine",
      index: this.index,
    };
    return options;
  }
}
