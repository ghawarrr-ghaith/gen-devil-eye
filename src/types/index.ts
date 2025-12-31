export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: number;
}

export enum EyeColor {
  GOLDEN = 'golden yellow',
  RED = 'crimson red',
  BLUE = 'piercing blue',
  PURPLE = 'mystic purple',
  WHITE = 'ghostly white',
  GREEN = 'toxic green',
  PINK = 'neon pink',
  ORANGE = 'sunset orange',
  CYAN = 'cyan turquoise',
  SILVER = 'quicksilver',
  BLACK = 'abyssal black',
  MAGENTA = 'electric magenta',
  LIME = 'electric lime',
  AMBER = 'bright amber',
  TEAL = 'deep teal',
  VIOLET = 'royal violet',
  ROSE = 'rose gold',
  MINT = 'mint green',
  CORAL = 'coral peach',
  INDIGO = 'deep indigo',
  RUBY = 'ruby red',
  EMERALD = 'emerald green',
  SAPPHIRE = 'sapphire blue'
}

export enum EyePattern {
  CLASSIC = 'Classic Control',
  SPIRAL = 'Hypnotic Spiral',
  TARGET = 'Target Lock',
  VOID = 'Void Stare',
  RIPPLE = 'Water Ripple',
  GEAR = 'Mechanical Gear',
  SUNBURST = 'Sunburst',
  ECLIPSE = 'Solar Eclipse',
  WEB = 'Spider Web',
  RADAR = 'Radar Sweep',
  FRACTAL = 'Fractal Rings',
  DIGITAL = 'Digital Glitch',
  VORTEX = 'Vortex',
  BINARY = 'Binary Data',
  CIRCUIT = 'Circuit Board',
  FLOWER = 'Floral Mandala',
  SHATTERED = 'Shattered Glass',
  NEON = 'Neon Pulse',
  COSMIC = 'Cosmic Orbit',
  ABYSS = 'Abyssal Depth'
}

export interface GenerationSettings {
  color: EyeColor;
  pattern: EyePattern;
}
