import { describe, expect, it } from "vitest";
import { densityShader } from "./webgpuDensity";

// Words that WGSL keeps for itself and that are easy to take for a name.
// https://www.w3.org/TR/WGSL/#reserved-words
const reserved = new Set(
  "active as async attribute auto await become catch class common concept const_cast default delete demote do dynamic_cast enum explicit export extends extern external filter final from get goto groupshared highp impl implements import inline instanceof interface layout lowp macro match mediump meta mod module move mut mutable namespace new nil noinline noperspective null of operator package packoffset patch pixelfragment precise precision premerge priv protected pub public readonly ref regardless register require resource restrict self set shared sizeof smooth snorm static std subroutine super target template this throw trait try type typedef typeid typename typeof union unless unorm unsafe unsized use using varying virtual volatile wgsl where with writeonly yield".split(
    " ",
  ),
);

describe("density shader", () => {
  it("does not use a reserved word of WGSL as a name", () => {
    const names = [
      ...densityShader.matchAll(/\b(?:let|var|const|fn|struct)\s+(\w+)/g),
    ].map((match) => match[1]);

    expect(names).toContain("pipeMask");
    expect(names.filter((name) => reserved.has(name))).toEqual([]);
  });
});
