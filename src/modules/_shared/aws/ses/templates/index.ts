import { Languages } from '@Enums';
import { LoginRegisterSellerAmTemplate } from './login-register-seller.am.template';
import { TemplateNamesEnum } from '@/src/modules/_shared/aws/ses/enums/template-names-enum';
import { LoginRegisterSellerRuTemplate } from '@/src/modules/_shared/aws/ses/templates/login-register-seller.ru.template';
import { LoginRegisterSellerEnTemplate } from '@/src/modules/_shared/aws/ses/templates/login-register-seller.en.template';

export const Templates: {
  [key in TemplateNamesEnum]: {
    [langKey in Languages]: string;
  };
} = {
  [TemplateNamesEnum.SellerLoginRegister]: {
    [Languages.EN]: LoginRegisterSellerEnTemplate,
    [Languages.RU]: LoginRegisterSellerRuTemplate,
    [Languages.AM]: LoginRegisterSellerAmTemplate,
  },
};
