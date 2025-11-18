enum Languages {
  EN = 'en',
  RU = 'ru',
  AM = 'am',
}

export enum TemplateNamesEnum {
  SellerLoginRegister = 'SellerLoginRegister',
}

export const SESTemplateNames: {
  [key in TemplateNamesEnum]: {
    [langKey in Languages]: string;
  };
} = {
  [TemplateNamesEnum.SellerLoginRegister]: {
    [Languages.EN]: 'GOSHUKA_TemplateSellerLoginRegisterEN',
    [Languages.RU]: 'GOSHUKA_TemplateSellerLoginRegisterRU',
    [Languages.AM]: 'GOSHUKA_TemplateSellerLoginRegisterAM',
  },
};

export const SESTemplateSubjects: {
  [key in TemplateNamesEnum]: {
    [langKey in Languages]: string;
  };
} = {
  [TemplateNamesEnum.SellerLoginRegister]: {
    [Languages.EN]: `🔐 [GoShuka] - Your OTP Code for Verification`,
    [Languages.RU]: `🔐 [GoShuka] - Ваш OTP-код для верификации`,
    [Languages.AM]: `🔐 [GoShuka] - Ձեր OTP կոդը վավերացման համար`,
  },
};
