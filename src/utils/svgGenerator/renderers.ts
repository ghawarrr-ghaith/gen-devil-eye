import { EyePattern } from '../../types';

interface RenderProps {
  cx: number;
  isRight: boolean;
  p: any;
  pc: any;
  eyeRadius: number;
  rotation: number;
  irisY: number;
  lidGap: number;
  height: number;
  pattern: EyePattern;
}

export const generateSingleEye = ({
  cx, isRight, p, pc, eyeRadius, rotation, irisY, lidGap, height, pattern
}: RenderProps) => {
    const rot = isRight ? -rotation : rotation;
    
    // Dynamic Ring Generation
    let ringsSvg = '';
    for (let i = 1; i <= pc.ringCount; i++) {
        const radius = eyeRadius * (1 - (i / (pc.ringCount + 1)));
        const opacity = 0.4 + (i * 0.05); // Fade in/out logic
        let strokeWidth = 3 * pc.ringThicknessMod;
        
        // Alternating thickness for visual interest if standard
        if (pattern === EyePattern.CLASSIC && i % 2 === 0) strokeWidth *= 2;

        let dash = '';
        if (pc.ringStyle === 'dashed') dash = `stroke-dasharray="${pc.dashArray}"`;
        if (pc.ringStyle === 'dotted') dash = `stroke-dasharray="${pc.dashArray}" stroke-linecap="round"`;

        ringsSvg += `<circle r="${radius}" fill="none" stroke="${p.rings}" stroke-width="${strokeWidth}" opacity="${opacity}" ${dash} />`;
    }

    // Special Shapes Layer
    let extraSvg = '';
    if (pc.extraShapes === 'gear') {
        const teeth = 12;
        let d = '';
        for(let i=0; i<teeth; i++) {
            const angle = (i / teeth) * Math.PI * 2;
            const x1 = Math.cos(angle) * eyeRadius * 0.9;
            const y1 = Math.sin(angle) * eyeRadius * 0.9;
            const x2 = Math.cos(angle) * eyeRadius * 1.05;
            const y2 = Math.sin(angle) * eyeRadius * 1.05;
            d += `M ${x1} ${y1} L ${x2} ${y2} `;
        }
        extraSvg += `<path d="${d}" stroke="${p.rings}" stroke-width="8" opacity="0.8" />`;
    }
    if (pc.extraShapes === 'flower') {
         extraSvg += `<path d="M0 -${eyeRadius} Q ${eyeRadius*0.5} 0 0 ${eyeRadius} Q -${eyeRadius*0.5} 0 0 -${eyeRadius} Z" fill="none" stroke="${p.rings}" stroke-width="2" opacity="0.5" transform="rotate(45)" />`;
         extraSvg += `<path d="M0 -${eyeRadius} Q ${eyeRadius*0.5} 0 0 ${eyeRadius} Q -${eyeRadius*0.5} 0 0 -${eyeRadius} Z" fill="none" stroke="${p.rings}" stroke-width="2" opacity="0.5" transform="rotate(-45)" />`;
    }
    if (pc.extraShapes === 'web') {
        for(let i=0; i<8; i++) {
            extraSvg += `<line x1="0" y1="0" x2="0" y2="${eyeRadius}" transform="rotate(${i * 45})" stroke="${p.rings}" stroke-width="1" opacity="0.6" />`;
        }
    }

    // Radial Lines
    let radialLines = '';
    if (pc.radialLines) {
        const count = pc.extraShapes === 'vortex' ? 20 : 40;
        for(let i=0; i<count; i++) {
            const angle = i * (360/count);
            let transform = `rotate(${angle})`;
            let y1 = eyeRadius*0.25;
            let y2 = eyeRadius*0.95;
            
            if (pc.extraShapes === 'vortex') {
                // Curved lines simulated by simple rotation offset?? SVG lines are straight. 
                // We'll just slant them using transform if possible, but rotate is easier.
                // Actually, let's just make them straight but slanted pattern
            }
            
            radialLines += `<line x1="0" y1="${y1}" x2="0" y2="${y2}" transform="${transform}" stroke="${p.radial}" stroke-width="1.5" opacity="${pc.radialOpacity}" />`;
        }
    }

    // Pupil Logic
    let pupilR = eyeRadius * 0.18 * 1.0; // using default pupilScale = 1.0
    if (pc.pupilShape === 'small' || pc.pupilShape === 'tiny') pupilR *= 0.5;
    
    let pupilSvg = `<circle r="${pupilR}" fill="${p.pupilOuter}" />`;
    if (pc.extraShapes === 'square_pupil') {
        pupilSvg = `<rect x="-${pupilR}" y="-${pupilR}" width="${pupilR*2}" height="${pupilR*2}" fill="${p.pupilOuter}" />`;
    }
    if (pc.pupilShape === 'eclipse') {
        pupilSvg = `<circle cx="5" cy="-5" r="${pupilR}" fill="${p.pupilOuter}" />`;
    }

    return `
      <g transform="translate(${cx}, ${height/2}) rotate(${rot})">
        <defs>
          <radialGradient id="grad-${cx}" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="10%" stop-color="${p.irisStart}" />
            <stop offset="95%" stop-color="${p.irisEnd}" />
          </radialGradient>
          <filter id="glow-${cx}" x="-50%" y="-50%" width="200%" height="200%">
             <feGaussianBlur stdDeviation="${20 * pc.glowIntensity}" result="coloredBlur"/>
             <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
             </feMerge>
          </filter>
        </defs>

        <!-- Behind Glow -->
        <circle r="${eyeRadius * 1.15}" fill="${p.glow}" opacity="${0.25 * pc.glowIntensity}" filter="url(#glow-${cx})" />

        <!-- The Eye Container -->
        <g transform="translate(0, ${irisY})">
           
           <!-- Iris Background -->
           <circle r="${eyeRadius}" fill="url(#grad-${cx})" />
           
           <!-- Radial Pattern -->
           <g>${radialLines}</g> 
           
           <!-- Extra Shapes -->
           <g>${extraSvg}</g>

           <!-- Rings -->
           <g>${ringsSvg}</g>

           <!-- Shadow Inset simulation -->
           <circle r="${eyeRadius}" fill="none" stroke="black" stroke-opacity="0.3" stroke-width="3" />

           <!-- Pupil -->
           ${pupilSvg}
           
           <!-- Inner Pupil Dot -->
           ${pc.extraShapes !== 'square_pupil' ? `<circle r="${pupilR * 0.45}" fill="black" />` : ''}

           <!-- Highlight/Glint -->
           <circle cx="${eyeRadius * 0.45}" cy="${-eyeRadius * 0.45}" r="${eyeRadius * 0.08}" fill="white" opacity="0.95" filter="blur(1px)" />

        </g>
      </g>
    `;
  };
