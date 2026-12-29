import { describe, expect, it } from "bun:test";
import { emptyModel, storeyRidge, transformStoreyPoint, type Storey } from "@/lib/cad-model";

const room: Storey = {
  id: "room-1",
  footprint: [
    { x: 0, z: 0 },
    { x: 4, z: 0 },
    { x: 4, z: 2 },
    { x: 0, z: 2 },
  ],
  wallHeight: 3,
  parapetHeight: 0,
};

describe("room roof controls", () => {
  it("rotates room geometry around its center on the X axis", () => {
    const point = transformStoreyPoint({ ...room, rotationX: 90 }, [2, 0, 2], 0);

    expect(point[0]).toBeCloseTo(2);
    expect(point[1]).toBeCloseTo(-1);
    expect(point[2]).toBeCloseTo(1);
  });

  it("rotates room geometry around its center on the Y axis", () => {
    const point = transformStoreyPoint({ ...room, rotationY: 90 }, [3, 0, 1], 0);

    expect(point[0]).toBeCloseTo(2);
    expect(point[1]).toBeCloseTo(0);
    expect(point[2]).toBeCloseTo(0);
  });

  it("uses a user-drawn off-center ridge when provided", () => {
    const model = emptyModel();
    const ridgeLine = { a: { x: 0.5, z: 0.25 }, b: { x: 3.5, z: 0.25 } };
    const ridge = storeyRidge(model, { ...room, roofType: "sloped", ridgeLine });

    expect(ridge.a).toEqual(ridgeLine.a);
    expect(ridge.b).toEqual(ridgeLine.b);
  });
});