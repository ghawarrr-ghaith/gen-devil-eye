import { EyeColor } from '../../types';

export const getPalette = (c: EyeColor) => {
    switch (c) {
      case EyeColor.RED:
        return { 
          irisStart: '#ef4444', irisEnd: '#991b1b', 
          rings: '#450a0a', pupilOuter: '#450a0a', glow: '#ef4444', radial: '#7f1d1d' 
        };
      case EyeColor.BLUE:
        return { 
          irisStart: '#60a5fa', irisEnd: '#1e40af', 
          rings: '#172554', pupilOuter: '#0f172a', glow: '#60a5fa', radial: '#1e3a8a' 
        };
      case EyeColor.PURPLE:
        return { 
          irisStart: '#c084fc', irisEnd: '#7e22ce', 
          rings: '#3b0764', pupilOuter: '#2e1065', glow: '#c084fc', radial: '#581c87' 
        };
      case EyeColor.WHITE:
        return { 
          irisStart: '#f4f4f5', irisEnd: '#a1a1aa', 
          rings: '#18181b', pupilOuter: '#09090b', glow: '#ffffff', radial: '#3f3f46' 
        };
      case EyeColor.GREEN:
        return { 
          irisStart: '#4ade80', irisEnd: '#15803d', 
          rings: '#052e16', pupilOuter: '#022c22', glow: '#4ade80', radial: '#14532d' 
        };
      case EyeColor.PINK:
        return { 
          irisStart: '#f472b6', irisEnd: '#be185d', 
          rings: '#831843', pupilOuter: '#500724', glow: '#f472b6', radial: '#9d174d' 
        };
      case EyeColor.ORANGE:
        return { 
          irisStart: '#fb923c', irisEnd: '#c2410c', 
          rings: '#7c2d12', pupilOuter: '#431407', glow: '#fb923c', radial: '#9a3412' 
        };
      case EyeColor.CYAN:
        return { 
          irisStart: '#22d3ee', irisEnd: '#0e7490', 
          rings: '#164e63', pupilOuter: '#083344', glow: '#22d3ee', radial: '#155e75' 
        };
      case EyeColor.SILVER:
        return { 
          irisStart: '#e5e7eb', irisEnd: '#6b7280', 
          rings: '#374151', pupilOuter: '#111827', glow: '#e5e7eb', radial: '#4b5563' 
        };
      case EyeColor.BLACK:
        return { 
          irisStart: '#71717a', irisEnd: '#27272a', 
          rings: '#000000', pupilOuter: '#000000', glow: '#52525b', radial: '#18181b' 
        };
      case EyeColor.MAGENTA:
        return { 
          irisStart: '#e879f9', irisEnd: '#a21caf', 
          rings: '#701a75', pupilOuter: '#4a044e', glow: '#e879f9', radial: '#86198f' 
        };
      case EyeColor.LIME:
        return { 
          irisStart: '#bef264', irisEnd: '#65a30d', 
          rings: '#3f6212', pupilOuter: '#1a2e05', glow: '#bef264', radial: '#4d7c0f' 
        };
      case EyeColor.AMBER:
        return { 
          irisStart: '#fbbf24', irisEnd: '#d97706', 
          rings: '#78350f', pupilOuter: '#451a03', glow: '#fbbf24', radial: '#92400e' 
        };
      case EyeColor.TEAL:
        return { 
          irisStart: '#14b8a6', irisEnd: '#0f766e', 
          rings: '#134e4a', pupilOuter: '#042f2e', glow: '#14b8a6', radial: '#115e59' 
        };
      case EyeColor.VIOLET:
        return { 
          irisStart: '#a78bfa', irisEnd: '#6d28d9', 
          rings: '#4c1d95', pupilOuter: '#2e1065', glow: '#a78bfa', radial: '#5b21b6' 
        };
      case EyeColor.ROSE:
        return { 
          irisStart: '#fda4af', irisEnd: '#e11d48', 
          rings: '#881337', pupilOuter: '#4c0519', glow: '#fda4af', radial: '#9f1239' 
        };
      case EyeColor.MINT:
        return { 
          irisStart: '#6ee7b7', irisEnd: '#059669', 
          rings: '#064e3b', pupilOuter: '#022c22', glow: '#6ee7b7', radial: '#047857' 
        };
      case EyeColor.CORAL:
        return { 
          irisStart: '#fdba74', irisEnd: '#ea580c', 
          rings: '#7c2d12', pupilOuter: '#431407', glow: '#fdba74', radial: '#9a3412' 
        };
      case EyeColor.INDIGO:
        return { 
          irisStart: '#818cf8', irisEnd: '#4338ca', 
          rings: '#1e1b4b', pupilOuter: '#0f0a2e', glow: '#818cf8', radial: '#312e81' 
        };
      case EyeColor.RUBY:
        return { 
          irisStart: '#f87171', irisEnd: '#b91c1c', 
          rings: '#7f1d1d', pupilOuter: '#450a0a', glow: '#f87171', radial: '#991b1b' 
        };
      case EyeColor.EMERALD:
        return { 
          irisStart: '#34d399', irisEnd: '#047857', 
          rings: '#064e3b', pupilOuter: '#022c22', glow: '#34d399', radial: '#065f46' 
        };
      case EyeColor.SAPPHIRE:
        return { 
          irisStart: '#3b82f6', irisEnd: '#1d4ed8', 
          rings: '#1e3a8a', pupilOuter: '#0f172a', glow: '#3b82f6', radial: '#1e40af' 
        };
      case EyeColor.GOLDEN:
      default:
        return { 
          irisStart: '#F4D03F', irisEnd: '#d9a300', 
          rings: '#3a0000', pupilOuter: '#1a0000', glow: '#F4D03F', radial: '#5c2b00' 
        };
    }
  };
