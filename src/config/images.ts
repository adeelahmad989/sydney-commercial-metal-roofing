/**
 * Development placeholder photography, licensed for editorial use via Pexels.
 * These are NOT company project photographs. Replace with genuine approved
 * photography when supplied. Never represent these as completed projects.
 */

const pexels = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Special-case Pexels slug.
const pexelsSlug = (slug: string, w: number) =>
  `https://images.pexels.com/photos/48882/${slug}?auto=compress&cs=tinysrgb&w=${w}`;

export const img = {
  heroHome: (w: number) => pexels(27793722, w),
  warehouseAerial: (w: number) => pexels(17113695, w),
  strataFacade: (w: number) => pexels(39996188, w),
  strataCurved: (w: number) => pexels(39290048, w),
  officeFacade: (w: number) => pexels(3777410, w),
  schoolBuilding: (w: number) => pexels(39425096, w),
  schoolBrick: (w: number) => pexels(35314982, w),
  rooferWorking: (w: number) => pexels(8853474, w),
  rooferCherryPicker: (w: number) => pexels(31762405, w),
  rooftopPlant: (w: number) => pexels(2539462, w),
  roofWalkShadow: (w: number) => pexels(4002755, w),
  workersSilhouette: (w: number) => pexels(32050399, w),
  warehousesAerial: (w: number) => pexels(4115457, w),
  sydneySkyline: (w: number) => pexels(783682, w),
  innerSydney: (w: number) => pexels(39259369, w),
  northSydney: (w: number) => pexels(5683142, w),
  easternSuburbs: (w: number) => pexels(8826809, w),
  parramatta: (w: number) => pexels(38110639, w),
  aerialRoof: (w: number) => pexels(39206295, w),
  droneRooftop: (w: number) => pexels(8811591, w),
  profileCloseup: (w: number) => pexelsSlug('roof-plate-tiles-brick-black-48882.jpeg', w),
  profileSunlight: (w: number) => pexels(9704349, w),
  profileBlue: (w: number) => pexels(10900775, w),
  orangeRoof: (w: number) => pexels(28720913, w),
  warehouseYellow: (w: number) => pexels(18289258, w),
  steelFacade: (w: number) => pexels(9280923, w),
};

/** Standard source widths for responsive sets. */
export const srcSet = (fn: (w: number) => string) =>
  [640, 960, 1400, 2000].map((w) => `${fn(w)} ${w}w`).join(', ');
