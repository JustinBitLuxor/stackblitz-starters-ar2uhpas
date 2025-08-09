// utils/gameCoverProcessor.ts
import { createCanvas, loadImage, CanvasRenderingContext2D } from 'canvas';

export interface GameCoverAnalysis {
  isLightBackground: boolean;
  dominantColors: string[];
  textContrast: number;
  hasTextOverlay: boolean;
}

export interface ProcessedGameCover {
  processedImageUrl: string;
  textColor: string;
  backgroundColor: string;
  maskOpacity: number;
}

export class GameCoverProcessor {
  private canvas: any;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = createCanvas(300, 400);
    this.ctx = this.canvas.getContext('2d');
  }

  /**
   * 分析游戏封面图像
   */
  async analyzeImage(imageUrl: string): Promise<GameCoverAnalysis> {
    try {
      const image = await loadImage(imageUrl);
      
      // 分析底部区域（文字通常在这里）
      const bottomRegion = this.analyzeBottomRegion(image);
      
      return {
        isLightBackground: bottomRegion.averageBrightness > 128,
        dominantColors: this.extractDominantColors(image),
        textContrast: this.calculateTextContrast(bottomRegion),
        hasTextOverlay: this.detectTextOverlay(image)
      };
    } catch (error) {
      console.error('Image analysis failed:', error);
      return {
        isLightBackground: false,
        dominantColors: ['#000000'],
        textContrast: 0.5,
        hasTextOverlay: false
      };
    }
  }

  /**
   * 生成处理后的游戏封面
   */
  async generateProcessedCover(
    originalImageUrl: string,
    gameName: string,
    providerName: string,
    analysis: GameCoverAnalysis
  ): Promise<ProcessedGameCover> {
    try {
      const image = await loadImage(originalImageUrl);
      
      // 设置画布尺寸
      this.canvas.width = image.width;
      this.canvas.height = image.height;
      
      // 绘制原始图像
      this.ctx.drawImage(image, 0, 0);
      
      // 根据分析结果应用遮罩
      const maskStyle = this.generateMaskStyle(analysis);
      this.applyMask(maskStyle);
      
      // 添加游戏名称
      this.addGameName(gameName, analysis);
      
      // 添加厂商信息
      this.addProviderInfo(providerName, analysis);
      
      // 转换为base64
      const processedImageUrl = this.canvas.toDataURL('image/jpeg', 0.9);
      
      return {
        processedImageUrl,
        textColor: analysis.isLightBackground ? '#ffffff' : '#000000',
        backgroundColor: maskStyle.backgroundColor,
        maskOpacity: maskStyle.opacity
      };
    } catch (error) {
      console.error('Cover processing failed:', error);
      throw error;
    }
  }

  /**
   * 分析图像底部区域
   */
  private analyzeBottomRegion(image: any) {
    const width = image.width;
    const height = image.height;
    const bottomHeight = Math.floor(height * 0.3); // 底部30%区域
    
    // 创建临时画布分析底部区域
    const tempCanvas = createCanvas(width, bottomHeight);
    const tempCtx = tempCanvas.getContext('2d');
    
    tempCtx.drawImage(image, 0, height - bottomHeight, width, bottomHeight, 0, 0, width, bottomHeight);
    
    const imageData = tempCtx.getImageData(0, 0, width, bottomHeight);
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
      averageBrightness: totalBrightness / pixelCount,
      imageData
    };
  }

  /**
   * 提取主色调
   */
  private extractDominantColors(image: any): string[] {
    // 简化的颜色提取算法
    const width = image.width;
    const height = image.height;
    
    const tempCanvas = createCanvas(width, height);
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(image, 0, 0);
    
    const imageData = tempCtx.getImageData(0, 0, width, height);
    const data = imageData.data;
    
    const colorMap = new Map<string, number>();
    
    for (let i = 0; i < data.length; i += 4) {
      const r = Math.floor(data[i] / 32) * 32;
      const g = Math.floor(data[i + 1] / 32) * 32;
      const b = Math.floor(data[i + 2] / 32) * 32;
      const color = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      
      colorMap.set(color, (colorMap.get(color) || 0) + 1);
    }
    
    // 返回出现频率最高的3个颜色
    return Array.from(colorMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([color]) => color);
  }

  /**
   * 计算文字对比度
   */
  private calculateTextContrast(bottomRegion: any): number {
    const brightness = bottomRegion.averageBrightness;
    return brightness / 255; // 0-1之间的值
  }

  /**
   * 检测是否有文字覆盖
   */
  private detectTextOverlay(image: any): boolean {
    // 简化的文字检测：检查是否有高对比度的边缘
    const width = image.width;
    const height = image.height;
    
    const tempCanvas = createCanvas(width, height);
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(image, 0, 0);
    
    const imageData = tempCtx.getImageData(0, 0, width, height);
    const data = imageData.data;
    
    let edgeCount = 0;
    
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        const currentBrightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
        
        // 检查周围像素的亮度差异
        const neighbors = [
          data[idx - 4], data[idx + 4], // 左右
          data[idx - width * 4], data[idx + width * 4] // 上下
        ];
        
        const avgNeighborBrightness = neighbors.reduce((sum, val) => sum + val, 0) / neighbors.length;
        const contrast = Math.abs(currentBrightness - avgNeighborBrightness);
        
        if (contrast > 50) { // 高对比度阈值
          edgeCount++;
        }
      }
    }
    
    const edgeRatio = edgeCount / (width * height);
    return edgeRatio > 0.1; // 如果超过10%的像素是高对比度边缘，认为有文字
  }

  /**
   * 生成遮罩样式
   */
  private generateMaskStyle(analysis: GameCoverAnalysis) {
    if (analysis.isLightBackground) {
      return {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        opacity: 0.9,
        textColor: '#ffffff'
      };
    } else {
      return {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        opacity: 0.6,
        textColor: '#ffffff'
      };
    }
  }

  /**
   * 应用遮罩
   */
  private applyMask(maskStyle: any) {
    const gradient = this.ctx.createLinearGradient(0, this.canvas.height * 0.7, 0, this.canvas.height);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(1, maskStyle.backgroundColor);
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, this.canvas.height * 0.7, this.canvas.width, this.canvas.height * 0.3);
  }

  /**
   * 添加游戏名称
   */
  private addGameName(gameName: string, analysis: GameCoverAnalysis) {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = 'bold 16px Arial';
    this.ctx.textAlign = 'left';
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    this.ctx.shadowBlur = 4;
    this.ctx.shadowOffsetX = 1;
    this.ctx.shadowOffsetY = 1;
    
    const x = 12;
    const y = this.canvas.height - 40;
    
    // 文字截断
    const maxWidth = this.canvas.width - 24;
    let displayText = gameName;
    
    while (this.ctx.measureText(displayText).width > maxWidth && displayText.length > 0) {
      displayText = displayText.slice(0, -1);
    }
    
    this.ctx.fillText(displayText, x, y);
  }

  /**
   * 添加厂商信息
   */
  private addProviderInfo(providerName: string, analysis: GameCoverAnalysis) {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = '12px Arial';
    this.ctx.textAlign = 'left';
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    this.ctx.shadowBlur = 2;
    this.ctx.shadowOffsetX = 1;
    this.ctx.shadowOffsetY = 1;
    
    const x = 12;
    const y = this.canvas.height - 20;
    
    // 文字截断
    const maxWidth = this.canvas.width - 24;
    let displayText = providerName;
    
    while (this.ctx.measureText(displayText).width > maxWidth && displayText.length > 0) {
      displayText = displayText.slice(0, -1);
    }
    
    this.ctx.fillText(displayText, x, y);
  }
}

// 单例实例
export const gameCoverProcessor = new GameCoverProcessor();
