class ManyLine {
  constructor(options) {
    this.points = options.points; // 初始点
    this.scale = options.scale; // 分线比例
    this.lineMode = options.lineMode; // 线段类型
    this.lines = []; // 线段集合
    this.scaleUnit = 0; // 比例为一的时候线段之间的距离
    this.index = options.index;
  }
  isSelected() {
    return currentShape === this;
  }
  getVertexs() {
    // 顶点集合用来判断点是否在矩形内
    return [...this.lines[1], this.lines[2][1], this.lines[2][0]];
  }
  getPoints() {
    return this.points;
  }
  setPoint1(x, y) {
    this.points.p1 = { x, y };
  }
  setPoint2(x, y) {
    this.points.p2 = { x, y };
  }
  getLines() {
    const { p1, p2 } = this.points;
    const wDis = Math.max(Math.abs(p1.x - p2.x), 10); // 获取线段宽度
    const hDis = Math.abs(p1.y - p2.y); // 获取线段宽度
    const x1bgx2 = p1.x > p2.x;
    this.scaleUnit = hDis;
    this.lines[0] = [
      { x: p1.x, y: p1.y },
      { x: p2.x, y: p2.y },
    ];
    if (this.lineMode === lineMode.straightLine) {
      this.lines[1] = [
        { x: 0, y: p1.y },
        { x: w, y: p1.y },
      ];
      this.lines[2] = [
        { x: 0, y: p2.y },
        { x: w, y: p2.y },
      ];
    }
    if (this.lineMode === lineMode.radial) {
      if (x1bgx2) {
        this.lines[1] = [
          { x: 0, y: p1.y },
          { x: p1.x, y: p1.y },
        ];
        this.lines[2] = [
          { x: 0, y: p2.y },
          { x: p1.x, y: p2.y },
        ];
      } else {
        this.lines[1] = [
          { x: 0, y: p1.y },
          { x: p2.x, y: p1.y },
        ];
        this.lines[2] = [
          { x: 0, y: p2.y },
          { x: p2.x, y: p2.y },
        ];
      }
    }
    if (this.lineMode === lineMode.lineSegment) {
      if (x1bgx2) {
        this.lines[1] = [
          { x: p2.x, y: p1.y },
          { x: p1.x, y: p1.y },
        ];
        this.lines[2] = [
          { x: p2.x, y: p2.y },
          { x: p1.x, y: p2.y },
        ];
      } else {
        this.lines[1] = [
          { x: p1.x, y: p1.y },
          { x: p2.x, y: p1.y },
        ];
        this.lines[2] = [
          { x: p1.x, y: p2.y },
          { x: p2.x, y: p2.y },
        ];
      }
    }
    let indexLine1, indexLine2;
    if (p2.y >= p1.y) {
      indexLine1 = this.lines[1][0];
      indexLine2 = this.lines[1][1];
    } else {
      indexLine1 = this.lines[2][0];
      indexLine2 = this.lines[2][1];
    }

    // 如果有分线(前三条线是国定的虚线);
    if (!this.scale) return;
    this.scale.forEach((scale, index) => {
      const scaleVal = this.scaleUnit * scale;
      this.lines[index + 3] = [
        { x: indexLine1.x, y: indexLine1.y + scaleVal },
        { x: indexLine2.x, y: indexLine2.y + scaleVal },
      ];
    });
  }
  draw() {
    this.getLines();
    this.drawPoint();
    this.lines.forEach(this.drawLine);
  }
  drawLine(line, index) {
    ctx.save();
    if (index < 3) {
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      line.forEach((point, pIndex) => {
        if (pIndex === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    }
    ctx.restore();
    if (index > 2) {
      ctx.beginPath();
      line.forEach((point, pIndex) => {
        if (pIndex === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    }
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
      points: this.points,
      lineMode: this.lineMode,
      scale: this.scale,
      type: "manyLine",
      index: this.index,
    };
    return options;
  }
}
