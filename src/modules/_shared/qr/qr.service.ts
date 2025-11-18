import { Injectable } from '@nestjs/common';
import { QRCodeCanvas } from '@loskir/styled-qr-code-node';

@Injectable()
export class QrService {
  async generateQrCode(text: string): Promise<Buffer | undefined> {
    const qrCode = new QRCodeCanvas({
      width: 1000,
      height: 1000,
      data: text,
      margin: 20,
      image: './src/modules/qr/static/domo-border.png',
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: 20,
        hideBackgroundDots: false,
        imageSize: 0.6,
      },
      dotsOptions: {
        color: '#582EF4',
        type: 'rounded',
        gradient: {
          type: 'linear',
          rotation: 55,
          colorStops: [
            { offset: 0, color: '#582EF4' },
            { offset: 1, color: '#0D003B' },
          ],
        },
      },
      qrOptions: {
        mode: 'Byte',
        errorCorrectionLevel: 'Q',
      },
    });

    try {
      return qrCode.toBuffer('png');
    } catch (err) {
      console.error('Error generating QR code:', err);
    }
  }
}
