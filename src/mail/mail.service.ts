import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter;
  constructor(private config: ConfigService) {
    this.transporter = createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: config.get<string>('MAIL_FROM'),
        clientId: config.get<string>('OAUTH2_CLIENT_ID'),
        clientSecret: config.get<string>('OAUTH2_CLIENT_SECRET'),
        refreshToken: config.get<string>('OAUTH2_REFRESH_TOKEN'),
      },
    });
  }

  async sendMail(to: string | string[], subject: string, html: string) {
    try {
      await this.transporter.sendMail({
        from: `something@gmail.com`, // TODO: get original email from config
        to,
        subject,
        html,
      });

      this.logger.log(
        `Email sent to ${to.toString()} with subject "${subject}"`,
      );
    } catch (error) {
      this.logger.error(`Failed to send email to ${to.toString()}`, error);
    }
  }
}
