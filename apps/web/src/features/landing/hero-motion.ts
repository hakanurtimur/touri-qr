export type Vector3Tuple = readonly [number, number, number];
export type MutableVector3Tuple = [number, number, number];

export type HeroPose = {
  camera: {
    position: MutableVector3Tuple;
    target: MutableVector3Tuple;
  };
  model: {
    position: MutableVector3Tuple;
    rotation: MutableVector3Tuple;
  };
};

export const HADRIAN_BOUNDS = {
  min: [-6.9, 0, -2.4],
  max: [6.9, 8, 2.4],
  center: [0, 4, 0],
  size: [13.8, 8, 4.8],
} as const;

const START_POSE: HeroPose = {
  camera: {
    position: [HADRIAN_BOUNDS.size[0] * 0.6, HADRIAN_BOUNDS.size[1] * 0.6, 22.8],
    target: [0, -0.4, 0],
  },
  model: {
    position: [
      HADRIAN_BOUNDS.size[0] * 0.1,
      -HADRIAN_BOUNDS.center[1],
      HADRIAN_BOUNDS.size[2] * -0.05,
    ],
    rotation: [0, -0.22, 0],
  },
};

const END_POSE: HeroPose = {
  camera: {
    position: [HADRIAN_BOUNDS.size[0] * 0.05, HADRIAN_BOUNDS.size[1] * 0.3, 10.8],
    target: [0, -0.9, 0],
  },
  model: {
    position: [
      HADRIAN_BOUNDS.size[0] * -0.05,
      -HADRIAN_BOUNDS.center[1],
      HADRIAN_BOUNDS.size[2] * 0.05,
    ],
    rotation: [0, 0.06, 0],
  },
};

export function clampHeroProgress(progress: number) {
  if (!Number.isFinite(progress)) {
    return 0;
  }

  return Math.min(1, Math.max(0, progress));
}

function interpolate(start: number, end: number, progress: number) {
  const value = start + (end - start) * progress;

  return Math.round(value * 1_000_000) / 1_000_000;
}

function interpolateVectorInto(
  target: MutableVector3Tuple,
  start: Vector3Tuple,
  end: Vector3Tuple,
  progress: number,
): MutableVector3Tuple {
  target[0] = interpolate(start[0], end[0], progress);
  target[1] = interpolate(start[1], end[1], progress);
  target[2] = interpolate(start[2], end[2], progress);

  return target;
}

export function createHeroPose(): HeroPose {
  return {
    camera: {
      position: [0, 0, 0],
      target: [0, 0, 0],
    },
    model: {
      position: [0, 0, 0],
      rotation: [0, 0, 0],
    },
  };
}

export function writeHeroPose(target: HeroPose, progress: number): HeroPose {
  const clampedProgress = clampHeroProgress(progress);
  const easedProgress =
    clampedProgress * clampedProgress * (3 - 2 * clampedProgress);

  interpolateVectorInto(
    target.camera.position,
    START_POSE.camera.position,
    END_POSE.camera.position,
    easedProgress,
  );
  interpolateVectorInto(
    target.camera.target,
    START_POSE.camera.target,
    END_POSE.camera.target,
    easedProgress,
  );
  interpolateVectorInto(
    target.model.position,
    START_POSE.model.position,
    END_POSE.model.position,
    easedProgress,
  );
  interpolateVectorInto(
    target.model.rotation,
    START_POSE.model.rotation,
    END_POSE.model.rotation,
    easedProgress,
  );

  return target;
}

export function getHeroPose(progress: number): HeroPose {
  return writeHeroPose(createHeroPose(), progress);
}
