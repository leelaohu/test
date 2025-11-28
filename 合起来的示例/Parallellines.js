// 平行线
class ParallelLines {
  constructor(options) {
    this.options = options;
    this.points = options.points;
    this.p1 = options.points[0];
    this.p2 = options.points[1];
    this.p3 = options.points[2];
    this.lineMode = options.lineMode;
    this.linePoints = [];
    this.index = options.index;
  }
  getLinePoints() {
    if (this.lineMode === lineMode.straightLine) {
      const kb = getKB(this.p1, this.p2);
      const k = kb.k;
      const b = kb.b;
      const w = canvas.width;
      const p1 = { x: 0, y: b };
      const p2 = { x: w, y: k * w + b };
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const mid = this.p3;
      let p4 = {
        x: mid.x - dx / 2,
        y: mid.y - dy / 2,
      };
      let p5 = {
        x: mid.x + dx / 2,
        y: mid.y + dy / 2,
      };
      const kb1 = getKB(p4, p5);
      const k1 = kb1.k;
      const b1 = kb1.b;
      p4 = { x: 0, y: b1 };
      p5 = { x: w, y: k1 * w + b1 };
      this.linePoints = [p1, p2, p5, this.p3, p4];
    }
    if (this.lineMode === lineMode.radial) {
      //  p2在p1左侧
      if (this.p2.x <= this.p1.x) {
        const kb = getKB(this.p1, this.p2);
        const k = kb.k;
        const b = kb.b;
        const w = canvas.width;
        const p1 = this.p1;
        const p2 = { x: 0, y: b };
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const mid = this.p3;
        let p4 = {
          x: mid.x - dx / 2,
          y: mid.y - dy / 2,
        };
        let p5 = {
          x: mid.x + dx / 2,
          y: mid.y + dy / 2,
        };
        const kb1 = getKB(p4, p5);
        const k1 = kb1.k;
        const b1 = kb1.b;
        p5 = { x: 0, y: b1 };
        this.linePoints = [p1, p2, p5, this.p3, p4];
      }
      //  p2在p1右侧
      if (this.p2.x >= this.p1.x) {
        const kb = getKB(this.p1, this.p2);
        const k = kb.k;
        const b = kb.b;
        const w = canvas.width;
        const p1 = this.p1;
        const p2 = { x: w, y: k * w + b };
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const mid = this.p3;
        let p4 = {
          x: mid.x - dx / 2,
          y: mid.y - dy / 2,
        };
        let p5 = {
          x: mid.x + dx / 2,
          y: mid.y + dy / 2,
        };
        const kb1 = getKB(p4, p5);
        const k1 = kb1.k;
        const b1 = kb1.b;
        p5 = { x: w, y: k1 * w + b1 };
        this.linePoints = [p1, p2, p5, this.p3, p4];
      }
    }
    if (this.lineMode === lineMode.lineSegment) {
      const points = [this.p1, this.p2, this.p3];
      const dx = points[1].x - points[0].x;
      const dy = points[1].y - points[0].y;
      const mid = points[2];
      const oppositeMidPoint = mid;
      const p4 = {
        x: oppositeMidPoint.x - dx / 2,
        y: oppositeMidPoint.y - dy / 2,
      };
      const p5 = {
        x: oppositeMidPoint.x + dx / 2,
        y: oppositeMidPoint.y + dy / 2,
      };
      this.linePoints = [this.p1, this.p2, p5, this.p3, p4];
    }
  }
  draw() {
    this.getLinePoints();
    ctx.save();
    const [p1, p2, p3, p4, p5] = this.linePoints;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.lineTo(p4.x, p4.y);
    ctx.lineTo(p5.x, p5.y);
    ctx.closePath();
    ctx.fillStyle = rgbaVal;
    ctx.fill();
    ctx.stroke();
    this.drawPoint();
    ctx.restore();
  }
  isSelected() {
    return currentShape === this;
  }
  drawPoint() {
    if (!this.isSelected()) return;
    let points = this.points;
    for (let i = 0; i < points.length; i++) {
      ctx.fontSize = "30";
      ctx.fillText(i, points[i].x, points[i].y);
      if (currentPoint === i) {
        new Point(points[i].x, points[i].y).setActive(true).draw();
      } else {
        new Point(points[i].x, points[i].y).setActive(false).draw();
      }
    }
  }
  getNewOptions() {
    const options = {
      lineMode: this.lineMode,
      points: [this.p1, this.p2, this.p3],
      type: "parallelLines",
      index: this.index,
    };
    return options;
  }
}
