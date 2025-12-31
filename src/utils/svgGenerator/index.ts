import { GenerationSettings } from '../../types';
import { getPalette } from './palettes';
import { getPatternConfig } from './patterns';
import { generateSingleEye } from './renderers';

/**
 * Procedurally generates an SVG string for Makima-style eyes based on settings.
 * This is a pure, standalone generator with no external dependencies.
 */
export const generateEyeSvg = (settings: GenerationSettings): string => {
  const { color, pattern } = settings;

  const p = getPalette(color);
  const pc = getPatternConfig(pattern);

  // Default Expression modifiers (Fixed for SVG as per request: no gaze/expression control)
  const lidGap = 1.0; 
  const irisY = 0;
  const rotation = 0;

  // Canvas Setup
  const width = 1200;
  const height = 675;
  
  // Design Geometry
  const eyeRadius = 135; // Slightly larger for detail
  const cxLeft = 340; 
  const cxRight = 860;

  const commonProps = {
    p,
    pc,
    eyeRadius,
    rotation,
    irisY,
    lidGap,
    height,
    pattern
  };

  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <!-- Left Eye -->
      ${generateSingleEye({ ...commonProps, cx: cxLeft, isRight: false })}
      <!-- Right Eye -->
      ${generateSingleEye({ ...commonProps, cx: cxRight, isRight: true })}
    </svg>
  `;

  const base64 = btoa(unescape(encodeURIComponent(svgString.trim())));
  return `data:image/svg+xml;base64,${base64}`;
};
