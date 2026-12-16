import strataFacadeAsset from '@/assets/strata-apartment-metal-roof.jpg.asset.json';
import officeFacadeAsset from '@/assets/retail-office-metal-roof.jpg.asset.json';
import warehouseAerialAsset from '@/assets/commercial-roof-replacement.jpg.asset.json';
import profileCloseupAsset from '@/assets/concealed-fix-roof-profile.jpg.asset.json';
import profileSunlightAsset from '@/assets/trapezoidal-roof-profile.jpg.asset.json';
import innerSydneyAsset from '@/assets/inner-sydney-rooftops.jpg.asset.json';
import northSydneyAsset from '@/assets/north-shore-rooftops.jpg.asset.json';
import easternSuburbsAsset from '@/assets/eastern-suburbs-coastal-rooftops.jpg.asset.json';
import parramattaAsset from '@/assets/parramatta-hills-rooftops.jpg.asset.json';
import warehousesAerialAsset from '@/assets/commercial-roofs-aerial.jpg.asset.json';
import roofWalkShadowAsset from '@/assets/roof-inspection-walk.jpg.asset.json';
import workersSilhouetteAsset from '@/assets/roofing-crew-at-work.jpg.asset.json';
import rooferCherryPickerAsset from '@/assets/strata-roof-access-lift.jpg.asset.json';

/**
 * Site imagery: generated illustrative images (stored as assets) plus a few
 * Pexels stock photographs. These are NOT company project photographs. Replace
 * with genuine approved photography when supplied. Never represent these as
 * completed projects.
 */

const pexels = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;


export const img = {
  warehouseAerial: (_w: number) => warehouseAerialAsset.url,
  strataFacade: (_w: number) => strataFacadeAsset.url,
  officeFacade: (_w: number) => officeFacadeAsset.url,
  schoolBuilding: (w: number) => pexels(39425096, w),
  rooferWorking: (w: number) => pexels(8853474, w),
  rooferCherryPicker: (_w: number) => rooferCherryPickerAsset.url,
  rooftopPlant: (w: number) => pexels(2539462, w),
  roofWalkShadow: (_w: number) => roofWalkShadowAsset.url,
  workersSilhouette: (_w: number) => workersSilhouetteAsset.url,
  warehousesAerial: (_w: number) => warehousesAerialAsset.url,
  innerSydney: (_w: number) => innerSydneyAsset.url,
  northSydney: (_w: number) => northSydneyAsset.url,
  easternSuburbs: (_w: number) => easternSuburbsAsset.url,
  parramatta: (_w: number) => parramattaAsset.url,
  droneRooftop: (w: number) => pexels(8811591, w),
  profileCloseup: (_w: number) => profileCloseupAsset.url,
  profileSunlight: (_w: number) => profileSunlightAsset.url,
  profileBlue: (w: number) => pexels(10900775, w),
  steelFacade: (w: number) => pexels(9280923, w),
};

/** Standard source widths for responsive sets. */
export const srcSet = (fn: (w: number) => string) =>
  // A stored asset has one size, so it gets no responsive set.
  fn(640) === fn(2000)
    ? undefined
    : [640, 960, 1400, 2000].map((w) => `${fn(w)} ${w}w`).join(', ');
