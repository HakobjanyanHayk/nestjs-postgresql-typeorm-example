import { IsNotEmpty, IsString } from 'class-validator';
// eslint-disable-next-line import/extensions

export class CreateOrUpdateTemplateDto {
  @IsNotEmpty()
  @IsString()
  TemplateName!: string; // SESTemplateNames[TemplateNamesEnum.${value}][Languages]

  @IsNotEmpty()
  @IsString()
  SubjectPart!: string;

  @IsNotEmpty()
  @IsString()
  HtmlPart!: string;
}
