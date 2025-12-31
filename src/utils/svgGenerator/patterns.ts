import { EyePattern } from '../../types';

export const getPatternConfig = (pat: EyePattern) => {
    const config = {
      ringCount: 5,
      ringStyle: 'solid', // solid, dashed, dotted
      dashArray: '0',
      radialLines: true,
      radialOpacity: 0.15,
      ringThicknessMod: 1.0,
      pupilShape: 'circle',
      glowIntensity: 1.0,
      extraShapes: 'none', // none, gear, star, polygon
    };

    switch (pat) {
      case EyePattern.CLASSIC:
        break; // Default
      case EyePattern.SPIRAL:
        config.ringCount = 8;
        config.ringThicknessMod = 0.8;
        // SVG doesn't do true spiral easily with circles, simulate with offset clipping or just many thin rings
        break;
      case EyePattern.TARGET:
        config.ringCount = 4;
        config.ringThicknessMod = 3.0; // Thick rings
        config.radialLines = false;
        break;
      case EyePattern.VOID:
        config.ringCount = 2;
        config.radialOpacity = 0.05;
        config.glowIntensity = 0.5;
        config.pupilShape = 'small';
        break;
      case EyePattern.RIPPLE:
        config.ringStyle = 'variable';
        config.ringCount = 6;
        break;
      case EyePattern.GEAR:
        config.extraShapes = 'gear';
        config.ringStyle = 'dashed';
        config.dashArray = '20 10';
        break;
      case EyePattern.SUNBURST:
        config.radialLines = true;
        config.radialOpacity = 0.5; // Strong radial
        config.ringCount = 3;
        break;
      case EyePattern.ECLIPSE:
        config.pupilShape = 'eclipse'; // Offset pupil
        break;
      case EyePattern.WEB:
        config.ringCount = 4;
        config.extraShapes = 'web';
        break;
      case EyePattern.RADAR:
        config.ringStyle = 'dashed';
        config.dashArray = '60 60';
        config.ringCount = 4;
        break;
      case EyePattern.FRACTAL:
        config.ringCount = 12;
        config.ringThicknessMod = 0.3;
        break;
      case EyePattern.DIGITAL:
        config.ringStyle = 'dashed';
        config.dashArray = '10 5 2 5'; // Random-ish look
        config.extraShapes = 'square_pupil';
        break;
      case EyePattern.VORTEX:
        config.extraShapes = 'vortex'; // Curved radial lines
        config.radialLines = false;
        break;
      case EyePattern.BINARY:
        config.ringStyle = 'dashed';
        config.dashArray = '8 8'; // 1 0 1 0
        break;
      case EyePattern.CIRCUIT:
        config.extraShapes = 'circuit';
        config.ringCount = 3;
        break;
      case EyePattern.FLOWER:
        config.extraShapes = 'flower';
        config.ringCount = 4;
        break;
      case EyePattern.SHATTERED:
        config.ringStyle = 'dashed';
        config.dashArray = '40 20 5 15';
        config.ringCount = 4;
        break;
      case EyePattern.NEON:
        config.glowIntensity = 2.0;
        config.ringThicknessMod = 0.8;
        break;
      case EyePattern.COSMIC:
        config.ringStyle = 'dotted';
        config.dashArray = '1 15';
        config.ringCount = 8;
        break;
      case EyePattern.ABYSS:
        config.ringCount = 10;
        config.ringThicknessMod = 0.2;
        config.pupilShape = 'tiny';
        break;
      default:
        break;
    }
    return config;
  };
