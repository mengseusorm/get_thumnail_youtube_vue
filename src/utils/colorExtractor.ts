export interface ColorInfo {
  hex: string;
  rgb: { r: number; g: number; b: number };
  count: number;
}

export const extractColorsFromImage = async (imageUrl: string): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }
        
        // Resize image for faster processing
        const maxSize = 100;
        const scale = Math.min(maxSize / img.width, maxSize / img.height);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const colors = extractDominantColors(imageData);
        
        resolve(colors);
      } catch (error) {
        reject(error);
      }
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    // Add timestamp to bypass CORS issues
    img.src = imageUrl + '?' + Date.now();
  });
};

const extractDominantColors = (imageData: ImageData): string[] => {
  const colorMap = new Map<string, number>();
  const data = imageData.data;
  
  // Sample every 4th pixel for performance
  for (let i = 0; i < data.length; i += 16) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    
    // Skip if any value is undefined or alpha is low
    if (r === undefined || g === undefined || b === undefined || a === undefined || a < 128) continue;
    
    // Group similar colors by rounding to nearest 32
    const roundedR = Math.round(r / 32) * 32;
    const roundedG = Math.round(g / 32) * 32;
    const roundedB = Math.round(b / 32) * 32;
    
    // Skip very dark or very light colors
    const brightness = (roundedR + roundedG + roundedB) / 3;
    if (brightness < 30 || brightness > 225) continue;
    
    const hex = rgbToHex(roundedR, roundedG, roundedB);
    colorMap.set(hex, (colorMap.get(hex) || 0) + 1);
  }
  
  // Sort by frequency and return top 6 colors
  const sortedColors = Array.from(colorMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([hex]) => hex);
  
  return sortedColors;
};

const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b].map(x => {
    const hex = Math.max(0, Math.min(255, x)).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};