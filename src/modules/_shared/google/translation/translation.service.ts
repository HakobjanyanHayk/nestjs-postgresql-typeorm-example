// eslint-disable-next-line check-file/folder-naming-convention
import { Injectable } from '@nestjs/common';
import { v2 } from '@google-cloud/translate';
import { ConfigService } from '@nestjs/config';
import { Languages } from '@Enums';
import { MultiLanguageDto } from '@Common/helpers';
import { Environment, EnvironmentVariables } from '@/src/env.validation';

@Injectable()
export class TranslationService {
  private readonly APP_ENV = this.configService.get<Environment>('APP_ENV', {
    infer: true,
  }) as Environment;

  constructor(private readonly configService: ConfigService<EnvironmentVariables, true>) {}

  private translate = new v2.Translate({
    key: this.configService.get('GOOGLE_AUTH_KEY'),
  });

  async translateText(text: string, to: Languages): Promise<string> {
    try {
      // Do not use Google Translate in development
      if (this.APP_ENV !== Environment.Production) {
        return '';
      }

      const [translation] = await this.translate.translate(text, to);

      return translation;
    } catch (error) {
      console.error('Error translating text:', error);
      throw error;
    }
  }

  async translateToMultiLanguage(from: Languages, text: string): Promise<MultiLanguageDto> {
    try {
      return Promise.all(
        Object.values(Languages).map(async (lang) => {
          return lang === from ? text : this.translateText(text, lang);
        }),
      ).then((translations) => {
        return Object.values(Languages).reduce((acc, lang, index) => {
          acc[lang] = translations[index];

          return acc;
        }, {} as MultiLanguageDto);
      });
    } catch (error) {
      console.error('Error translating text:', error);
      throw error;
    }
  }
}
