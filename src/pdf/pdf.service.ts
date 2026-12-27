import { Injectable } from '@nestjs/common';
import puppeteer from 'puppeteer';
import { revestimientoPropuestaTemplate } from './templates/revestimiento-propuesta';
import { RevestimientosService } from '../revestimientos/revestimientos.service';

@Injectable()
export class PdfService {
  constructor(private readonly revestimientoService: RevestimientosService) {}

  async generatePdfFromHtml(html: string): Promise<Buffer> {
    const browser = await puppeteer.launch({
      headless: true,
      // /dev/shm mide 64 MB en Docker y Chrome se cae al llenarlo.
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
      ],
    });

    try {
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'networkidle0' });
      await page.evaluateHandle('document.fonts.ready');

      const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
      });
      return Buffer.from(pdf);
    } finally {
      await browser.close();
    }
  }

  async generatePropuestaRevestimientoPdf(
    revestimientoId: string,
    onlyHtml?: boolean,
  ): Promise<Buffer | string> {
    const revestimiento =
      await this.revestimientoService.findOne(revestimientoId);
    const html = revestimientoPropuestaTemplate(revestimiento);
    if (onlyHtml) {
      return html;
    }
    const pdf = await this.generatePdfFromHtml(html);
    return pdf;
  }
}
