import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface QRCodeType {
  new (element: HTMLElement, options: { text: string; width: number; height: number }): void;
}

declare global {
  interface Window {
    QRCode: QRCodeType;
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent  implements AfterViewInit {
@ViewChild('qrCodeContainer') qrCodeContainer!: ElementRef<HTMLDivElement>;
  qrText: string | undefined;
  isQRGenerated: boolean = false;

  ngAfterViewInit() {
    this.generateQRCode();
  }

  generateQRCode() {
    if (this.qrCodeContainer && window.QRCode) {
      this.qrCodeContainer.nativeElement.innerHTML = '';
      if(this.qrText){
        new window.QRCode(this.qrCodeContainer.nativeElement, {
          text: this.qrText,
          width: 128,
          height: 128
        });
        this.isQRGenerated = true;
      }
    } else {
      console.error('QRCode library or container not found');
    }
  }

  exportQRCode() {
    const canvas = this.qrCodeContainer.nativeElement.querySelector('canvas');
    if (!canvas) {
      console.error('No QR code canvas found');
      return;
    }

    const pngUrl = canvas.toDataURL('image/png');
    const pngLink = document.createElement('a');
    pngLink.href = pngUrl;
    pngLink.download = 'qrcode.png';
    pngLink.click();
  }

  clear(){
    this.isQRGenerated = false;
    this.qrText = '';
    this.qrCodeContainer.nativeElement.innerHTML = '';
  }
}
