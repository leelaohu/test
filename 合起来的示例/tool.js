const lineMode = {
  straightLine: 1,
  radial: 2,
  lineSegment: 3,
};
// 判断点是否在多边形内
function PointInPoly(pt, poly) {
  for (var c = false, i = -1, l = poly.length, j = l - 1; ++i < l; j = i)
    ((poly[i].y <= pt.y && pt.y < poly[j].y) ||
      (poly[j].y <= pt.y && pt.y < poly[i].y)) &&
      pt.x <
        ((poly[j].x - poly[i].x) * (pt.y - poly[i].y)) /
          (poly[j].y - poly[i].y) +
          poly[i].x &&
      (c = !c);
  return c;
}
// 判断点是否在园内
function isPointInCircle(point, circle) {
  return Math.hypot(point.x - circle.x, point.y - circle.y) <= 2.5 * radius;
}

// 判断点是否在直线附近
function isPointOnLine(px, py, x1, y1, x2, y2) {
  return isPointNearLine({ x: px, y: py }, { x: x2, y: y2 }, { x: x1, y: y1 });
}
// 判断点是否在直线附近
function isPointNearLine(point, lineStart, lineEnd) {
  let tolerance = 10;
  const dx = lineEnd.x - lineStart.x;
  const dy = lineEnd.y - lineStart.y;
  if (dx === 0) {
    // 垂直直线的情况
    return Math.abs(point.x - lineStart.x) <= tolerance;
  } else if (dy === 0) {
    // 水平直线的情况
    return Math.abs(point.y - lineStart.y) <= tolerance;
  } else {
    // 一般情况，根据直线方程判断
    const slope = dy / dx;
    const yIntercept = lineStart.y - slope * lineStart.x;
    const distance =
      Math.abs(point.y - (slope * point.x + yIntercept)) /
      Math.sqrt(1 + slope * slope);
    return distance <= tolerance;
  }
}
// 获取直线斜率
function getKB(point1, point2) {
  // 提取两点的坐标
  let x1 = point1.x;
  let y1 = point1.y;
  let x2 = point2.x;
  let y2 = point2.y;
  // 计算斜率 k （正比例函数的比例系数）
  let k = (y2 - y1) / (x2 - x1);
  // 计算截距 b
  let b = y1 - k * x1;
  return {
    k,
    b,
  };
}
// 计算两点之间的距离
function getDistance(points) {
  const x = points[0].x - points[1].x;
  const y = points[0].y - points[1].y;
  return Math.sqrt(x * x + y * y);
}
function hexToRgb(hex) {
  // 移除前缀#符号
  hex = hex.replace(/^\s*#|\s*$/g, "");

  // 将三位十六进制数转换为十进制数值
  let red = parseInt(hex.substr(0, 2), 16);
  let green = parseInt(hex.substr(2, 2), 16);
  let blue = parseInt(hex.substr(4, 2), 16);

  return `rgba(${red}, ${green}, ${blue},0.3)`;
}
