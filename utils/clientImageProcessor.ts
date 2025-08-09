// utils/clientImageProcessor.ts
export interface ImageAnalysis {
  isLightBackground: boolean;
  averageBrightness: number;
  dominantColor: string;
  vibrantColor: string;
  textContrast: number;
}

export interface ProcessedImageData {
  processedImageUrl: string;
  maskOpacity: number;
  textColor: string;
  backgroundColor: string;
}

export class ClientImageProcessor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
  }

  /**
   * 分析图像（客户端版本）
   */
  async analyzeImage(imageUrl: string): Promise<ImageAnalysis> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        try {
          const analysis = this.performAnalysis(img);
          resolve(analysis);
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      img.src = imageUrl;
    });
  }

  /**
   * 生成处理后的图像 - 专注蒙层颜色
   */
  async processImage(
    imageUrl: string,
    gameName: string,
    providerName: string
  ): Promise<ProcessedImageData> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        try {
          const analysis = this.performAnalysis(img);
          const processedData = this.generateMaskedImage(img, gameName, providerName, analysis);
          resolve(processedData);
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      img.src = imageUrl;
    });
  }

  /**
   * 执行图像分析
   */
  private performAnalysis(img: HTMLImageElement): ImageAnalysis {
    // 设置画布尺寸
    this.canvas.width = img.width;
    this.canvas.height = img.height;
    
    // 绘制图像
    this.ctx.drawImage(img, 0, 0);
    
    // 分析底部区域
    const bottomRegion = this.analyzeBottomRegion();
    
    // 提取上半部分鲜艳颜色
    const vibrantColor = this.extractVibrantColor();
    
    return {
      isLightBackground: bottomRegion.averageBrightness > 128,
      averageBrightness: bottomRegion.averageBrightness,
      dominantColor: vibrantColor,
      vibrantColor: vibrantColor,
      textContrast: bottomRegion.averageBrightness / 255
    };
  }

  /**
   * 分析底部区域
   */
  private analyzeBottomRegion() {
    const width = this.canvas.width;
    const height = this.canvas.height;
    const bottomHeight = Math.floor(height * 0.3); // 底部30%区域
    
    const imageData = this.ctx.getImageData(0, height - bottomHeight, width, bottomHeight);
    const data = imageData.data;
    
    let totalBrightness = 0;
    let pixelCount = 0;
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = (r + g + b) / 3;
      totalBrightness += brightness;
      pixelCount++;
    }
    
    return {
      averageBrightness: totalBrightness / pixelCount
    };
  }

  /**
   * 提取上半部分鲜艳颜色（绿、红、金、紫、橙等）
   */
  private extractVibrantColor(): string {
    const width = this.canvas.width;
    const height = this.canvas.height;
    const upperHeight = Math.floor(height * 0.6); // 上半部分60%区域，更聚焦
    
    const imageData = this.ctx.getImageData(0, 0, width, upperHeight);
    const data = imageData.data;
    
    const colorMap = new Map<string, number>();
    const vibrantColors: Array<{color: string, saturation: number, brightness: number, count: number}> = [];
    
    // 更密集的采样分析上半部分
    for (let i = 0; i < data.length; i += 8) { // 每8个像素采样一次，提高精度
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      // 计算饱和度和亮度
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      const brightness = max;
      
      // 更严格的条件：高饱和度 + 适中亮度
      if (saturation > 0.25 && brightness > 80 && brightness < 220) {
        const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
        
        // 检查是否是常见的鲜艳颜色
        const isVibrant = this.isVibrantColor(r, g, b);
        
        if (isVibrant) {
          vibrantColors.push({
            color,
            saturation,
            brightness,
            count: (colorMap.get(color) || 0) + 1
          });
          colorMap.set(color, (colorMap.get(color) || 0) + 1);
        }
      }
    }
    
    // 如果没有找到鲜艳颜色，尝试更宽松的条件
    if (colorMap.size === 0) {
      for (let i = 0; i < data.length; i += 16) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const saturation = max === 0 ? 0 : (max - min) / max;
        
        // 放宽条件
        if (saturation > 0.2 && max > 60) {
          const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
          colorMap.set(color, (colorMap.get(color) || 0) + 1);
        }
      }
    }
    
    // 如果仍然没有找到，使用默认颜色
    if (colorMap.size === 0) {
      return '#4F46E5'; // 默认紫色
    }
    
    // 按出现频率和饱和度排序，优先选择高饱和度的颜色
    const sortedColors = Array.from(colorMap.entries())
      .map(([color, count]) => {
        const rgb = this.hexToRgb(color);
        const max = Math.max(rgb.r, rgb.g, rgb.b);
        const min = Math.min(rgb.r, rgb.g, rgb.b);
        const saturation = max === 0 ? 0 : (max - min) / max;
        return { color, count, saturation };
      })
      .sort((a, b) => {
        // 优先考虑饱和度，然后考虑出现频率
        if (Math.abs(a.saturation - b.saturation) > 0.1) {
          return b.saturation - a.saturation;
        }
        return b.count - a.count;
      });
    
    return sortedColors[0]?.color || '#4F46E5';
  }

  /**
   * 判断是否为鲜艳颜色
   */
  private isVibrantColor(r: number, g: number, b: number): boolean {
    // 定义常见的鲜艳颜色范围
    const vibrantRanges = [
      // 红色系
      { min: [150, 0, 0], max: [255, 100, 100] },
      // 绿色系
      { min: [0, 150, 0], max: [100, 255, 100] },
      // 蓝色系
      { min: [0, 0, 150], max: [100, 100, 255] },
      // 黄色/金色系
      { min: [200, 150, 0], max: [255, 255, 100] },
      // 紫色系
      { min: [100, 0, 150], max: [200, 100, 255] },
      // 橙色系
      { min: [200, 100, 0], max: [255, 180, 100] },
      // 粉色系
      { min: [200, 100, 150], max: [255, 180, 255] },
      // 青色系
      { min: [0, 150, 150], max: [100, 255, 255] }
    ];
    
    return vibrantRanges.some(range => 
      r >= range.min[0] && r <= range.max[0] &&
      g >= range.min[1] && g <= range.max[1] &&
      b >= range.min[2] && b <= range.max[2]
    );
  }

  /**
   * 生成带蒙层的图像
   */
  private generateMaskedImage(
    img: HTMLImageElement,
    gameName: string,
    providerName: string,
    analysis: ImageAnalysis
  ): ProcessedImageData {
    // 设置画布尺寸
    this.canvas.width = img.width;
    this.canvas.height = img.height;
    
    // 绘制原始图像
    this.ctx.drawImage(img, 0, 0);
    
    // 应用鲜艳颜色蒙层
    this.applyVibrantMask(analysis);
    
    // 转换为base64
    const processedImageUrl = this.canvas.toDataURL('image/jpeg', 0.9);
    
    return {
      processedImageUrl,
      maskOpacity: 0.7,
      textColor: '#ffffff',
      backgroundColor: analysis.vibrantColor
    };
  }

  /**
   * 应用鲜艳颜色蒙层
   */
  private applyVibrantMask(analysis: ImageAnalysis) {
    const { vibrantColor } = analysis;
    const rgb = this.hexToRgb(vibrantColor);
    
    // 计算颜色的亮度，用于调整蒙层透明度
    const brightness = (rgb.r + rgb.g + rgb.b) / 3;
    const baseOpacity = brightness > 150 ? 0.6 : 0.8; // 亮色用较低透明度，暗色用较高透明度
    
    // 创建渐变蒙层 - 使用提取的鲜艳颜色
    const gradient = this.ctx.createLinearGradient(0, this.canvas.height * 0.6, 0, this.canvas.height);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(0.3, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${baseOpacity * 0.3})`);
    gradient.addColorStop(0.7, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${baseOpacity * 0.7})`);
    gradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${baseOpacity})`);
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, this.canvas.height * 0.6, this.canvas.width, this.canvas.height * 0.4);
    
    // 添加一个微妙的深色叠加，确保文字可读性
    const textOverlay = this.ctx.createLinearGradient(0, this.canvas.height * 0.8, 0, this.canvas.height);
    textOverlay.addColorStop(0, 'transparent');
    textOverlay.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
    
    this.ctx.fillStyle = textOverlay;
    this.ctx.fillRect(0, this.canvas.height * 0.8, this.canvas.width, this.canvas.height * 0.2);
  }

  /**
   * 辅助函数：十六进制转RGB
   */
  private hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 79, g: 70, b: 229 }; // 默认紫色
  }
}

// 单例实例
export const clientImageProcessor = new ClientImageProcessor();
