import { Injectable } from '@nestjs/common';
import { Languages } from '@Enums';
import { SesService } from '@/src/modules/_shared/aws/ses/ses.service';
import { SESTemplateNames } from '@/src/modules/_shared/aws/ses/enums/template-names-enum';

@Injectable()
export class MailService {
  private readonly FROM = 'no-reply@goshuka.am';

  private getSource(FROM: string = this.FROM): string {
    return `GoShuka <${FROM}>`;
  }

  constructor(private readonly sesService: SesService) {}

  async sendOTPMail(language: Languages, to: string, otp: string): Promise<void> {
    return this.sesService.sendEmail({
      Source: this.getSource(),
      Template: SESTemplateNames.SellerLoginRegister[language],
      Destination: {
        ToAddresses: [to],
      },
      TemplateData: JSON.stringify({
        OTP_CODE: otp,
      }),
    });
  }
}
