import { Injectable, NotImplementedException } from '@nestjs/common';
import {
  CreateTemplateCommand,
  CreateTemplateCommandOutput,
  CreateTemplateRequest,
  DeleteTemplateCommand,
  DeleteTemplateCommandOutput,
  GetTemplateCommand,
  GetTemplateCommandOutput,
  GetTemplateRequest,
  SendTemplatedEmailCommand,
  SendTemplatedEmailRequest,
  SESClient,
  UpdateTemplateCommand,
  UpdateTemplateCommandOutput,
  UpdateTemplateRequest,
} from '@aws-sdk/client-ses';
import { ConfigService } from '@nestjs/config';
import { CreateOrUpdateTemplateDto } from '@/src/modules/_shared/aws/ses/dto/create-or-update-template-dto';
// import { SESPayload } from '@/src/modules/_shared/aws/ses/templates/payload.ses';

@Injectable()
export class SesService {
  ses: SESClient;

  constructor(private configService: ConfigService) {
    this.ses = new SESClient({
      region: this.configService.get<string>('AWS_REGION'),
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.get<string>('AWS_SECRET_ACCESS_KEY'),
      },
    });

    // Create or update SES templates
    // Promise.all([SESPayload.map((payload) => this.createOrUpdateTemplate(payload))]);
  }

  async createOrUpdateTemplate(templateData: CreateOrUpdateTemplateDto): Promise<void> {
    try {
      const existingTemplate = await this.getTemplate(templateData);

      if (existingTemplate?.Template) {
        await this.updateTemplate(templateData);
      } else {
        await this.createTemplate(templateData);
      }
    } catch (err) {
      if (err.Error?.Code === 'TemplateDoesNotExist') {
        await this.createTemplate(templateData);
      } else {
        throw new NotImplementedException(`Failed to create or update SES template: ${err}`);
      }
    }
  }

  async createTemplate(
    templateData: CreateOrUpdateTemplateDto,
  ): Promise<CreateTemplateCommandOutput> {
    const input: CreateTemplateRequest = { Template: templateData };
    const command = new CreateTemplateCommand(input);

    return this.ses.send(command);
  }

  async updateTemplate(
    templateData: CreateOrUpdateTemplateDto,
  ): Promise<UpdateTemplateCommandOutput> {
    const input: UpdateTemplateRequest = { Template: templateData };
    const command = new UpdateTemplateCommand(input);

    return this.ses.send(command);
  }

  async deleteTemplate(templateName: string): Promise<DeleteTemplateCommandOutput> {
    const input = {
      TemplateName: templateName,
    };
    const command = new DeleteTemplateCommand(input);

    return this.ses.send(command);
  }

  async getTemplate(templateData: CreateOrUpdateTemplateDto): Promise<GetTemplateCommandOutput> {
    const input: GetTemplateRequest = {
      TemplateName: templateData.TemplateName,
    };
    const command = new GetTemplateCommand(input);

    return this.ses.send(command);
  }

  async sendEmail(params: SendTemplatedEmailRequest): Promise<void> {
    const command = new SendTemplatedEmailCommand(params);

    return this.ses.send(command, (err, data) => {
      if (err) {
        console.error(err, err.stack, 'err in sendMail from SES');
      } else {
        console.log(`Mail sent to ( ${params.Destination.ToAddresses.map((e) => '<' + e + '> ')})`);
      }

      return data;
    });
  }
}
