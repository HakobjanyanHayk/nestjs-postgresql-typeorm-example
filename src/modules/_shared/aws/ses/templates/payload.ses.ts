import { Languages } from '@Enums';
import {
  SESTemplateNames,
  SESTemplateSubjects,
  TemplateNamesEnum,
} from '@/src/modules/_shared/aws/ses/enums/template-names-enum';
import { Templates } from '@/src/modules/_shared/aws/ses/templates/index';
import { CreateOrUpdateTemplateDto } from '@/src/modules/_shared/aws/ses/dto/create-or-update-template-dto';

// Can also be generated over mapping through "TemplateNamesEnum" and "Languages"
export const SESPayload: CreateOrUpdateTemplateDto[] = [
  {
    TemplateName: SESTemplateNames[TemplateNamesEnum.SellerLoginRegister][Languages.EN],
    SubjectPart: SESTemplateSubjects[TemplateNamesEnum.SellerLoginRegister][Languages.EN],
    HtmlPart: Templates[TemplateNamesEnum.SellerLoginRegister][Languages.EN],
  },
  {
    TemplateName: SESTemplateNames[TemplateNamesEnum.SellerLoginRegister][Languages.RU],
    SubjectPart: SESTemplateSubjects[TemplateNamesEnum.SellerLoginRegister][Languages.RU],
    HtmlPart: Templates[TemplateNamesEnum.SellerLoginRegister][Languages.RU],
  },
  {
    TemplateName: SESTemplateNames[TemplateNamesEnum.SellerLoginRegister][Languages.AM],
    SubjectPart: SESTemplateSubjects[TemplateNamesEnum.SellerLoginRegister][Languages.AM],
    HtmlPart: Templates[TemplateNamesEnum.SellerLoginRegister][Languages.AM],
  },
];
