
interface Point {
  x: number;
  y: number;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Rotates a point around an origin
function rotatePoint(point: Point, origin: Point, angle: number): Point {
    const radians = (Math.PI / 180) * angle;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const nx = cos * (point.x - origin.x) - sin * (point.y - origin.y) + origin.x;
    const ny = sin * (point.x - origin.x) + cos * (point.y - origin.y) + origin.y;
    return { x: nx, y: ny };
}


// Check if two line segments intersect
function lineSegmentsIntersect(p1: Point, q1: Point, p2: Point, q2: Point): boolean {
  function orientation(p: Point, q: Point, r: Point): number {
    const val = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
    if (val === 0) return 0; // Collinear
    return val > 0 ? 1 : 2; // Clockwise or Counterclockwise
  }

  function onSegment(p: Point, q: Point, r: Point): boolean {
    return (
      q.x <= Math.max(p.x, r.x) &&
      q.x >= Math.min(p.x, r.x) &&
      q.y <= Math.max(p.y, r.y) &&
      q.y >= Math.min(p.y, r.y)
    );
  }

  const o1 = orientation(p1, q1, p2);
  const o2 = orientation(p1, q1, q2);
  const o3 = orientation(p2, q2, p1);
  const o4 = orientation(p2, q2, q1);

  if (o1 !== o2 && o3 !== o4) {
    return true;
  }

  // Special cases for collinear points
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;

  return false;
}

export function lineIntersectsRect(p1: Point, p2: Point, rect: Rect): boolean {
  const { x, y, width, height } = rect;
  const topLeft = { x, y };
  const topRight = { x: x + width, y };
  const bottomLeft = { x, y: y + height };
  const bottomRight = { x: x + width, y: y + height };

  // Check against each side of the rectangle
  if (lineSegmentsIntersect(p1, p2, topLeft, topRight)) return true;
  if (lineSegmentsIntersect(p1, p2, topRight, bottomRight)) return true;
  if (lineSegmentsIntersect(p1, p2, bottomRight, bottomLeft)) return true;
  if (lineSegmentsIntersect(p1, p2, bottomLeft, topLeft)) return true;

  return false;
}

export function lineIntersectsRotatedRect(p1: Point, p2: Point, rect: Rect, angle: number): boolean {
    if (angle === 0) {
        return lineIntersectsRect(p1, p2, rect);
    }

    const { x, y, width, height } = rect;
    const center = { x: x + width / 2, y: y + height / 2 };

    const corners = [
        { x: x, y: y }, // Top-left
        { x: x + width, y: y }, // Top-right
        { x: x + width, y: y + height }, // Bottom-right
        { x: x, y: y + height }, // Bottom-left
    ];

    const rotatedCorners = corners.map(corner => rotatePoint(corner, center, angle));

    // Check against each rotated side of the rectangle
    if (lineSegmentsIntersect(p1, p2, rotatedCorners[0], rotatedCorners[1])) return true;
    if (lineSegmentsIntersect(p1, p2, rotatedCorners[1], rotatedCorners[2])) return true;
    if (lineSegmentsIntersect(p1, p2, rotatedCorners[2], rotatedCorners[3])) return true;
    if (lineSegmentsIntersect(p1, p2, rotatedCorners[3], rotatedCorners[0])) return true;

    return false;
}
