"use client";

import {
  Shader,
  FilmGrain,
  Kaleidoscope,
  StudioBackground,
} from "shaders/react";

export default function ShaderEffect() {
  return (
    <Shader>
      <StudioBackground
        ambientIntensity={96}
        ambientSpeed={3}
        backIntensity={0}
        backSoftness={0}
        blendMode="luminosity"
        center={{
          type: "mouse-position",
          reach: 0.7,
          originX: 0.22994652406417113,
          originY: 0.24564183835182252,
          momentum: 0.3,
          smoothing: 0.4,
        }}
        color="#06d434"
        fillAngle={72}
        fillIntensity={9}
        keyIntensity={38}
        wallCurvature={35}
      />
      <Kaleidoscope
        center={{
          type: "mouse-position",
          reach: 0.05,
          originX: 0.23707664884135474,
          originY: 0.2900158478605388,
          momentum: 0.5,
          smoothing: 0.5,
        }}
      />
      <FilmGrain strength={0.2} />
    </Shader>
  );
}
