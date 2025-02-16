import { Auth, google } from "googleapis";
import * as nodemailer from "nodemailer";
import fs from "fs";

export default class MailService {
  readonly #CREDENTIALS_PATH = "credentials.apps.googleusercontent.com.json";
  credentials: {
    client_id: string;
    client_secret: string;
    redirect_uris: string[];
  };
  googleClient: Auth.OAuth2Client;

  constructor() {
    this.credentials = JSON.parse(
      fs.readFileSync(this.#CREDENTIALS_PATH).toString()
    ).web;

    this.googleClient = new google.auth.OAuth2(
      this.credentials.client_id,
      this.credentials.client_secret,
      this.credentials.redirect_uris[0]
    );

    this.googleClient.setCredentials({
      refresh_token: process.env.REFRESH_TOKEN,
    });
  }

  async sendActivationMail(
    recipientEmail: string,
    activationLink: string,
    name: string
  ) {
    const accessToken = await this.googleClient.getAccessToken();

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAUTH2",
        user: process.env.GMAIL_ACCOUNT,
        clientId: this.credentials.client_id,
        clientSecret: this.credentials.client_secret,
        refreshToken: process.env.REFRESH_TOKEN,
        accessToken: accessToken,
      },
    } as nodemailer.TransportOptions);

    const mailOptions = {
      from: process.env.GMAIL_ACCOUNT,
      to: recipientEmail,
      subject: "Welcome to Take-A-Vote System! This is Activation email",
      text: `Welcome to Take-A-Vote System! Please activate your account by following this link: ${activationLink}`,
      html: `<div style="width: 100%; text-align: center; background-color: #C9C9CA; color: white;">
                <h1 style="background-color: #00BD9D; padding: 25px;font-family: Arial, sans-serif;">Welcome to Take-A-Vote Platform!</h1>
                <p style="text-align: left; margin-top: 25px; padding: 50px; font-family: Verdana, sans-serif; font-weight: semi-bold; font-size: 1.1rem; color: black;">
                	Congratulations ${name},
                    <br/><br/>
                  You have successfully signed up as a new user on Take-A-Vote platform!<br/><br/>
                  To start using it, you just need to verify your email address.<br/>
                  Please activate your account by following this link:
                  <a href="${activationLink}" style="text-decoration-color: #54DEFD; color: #131515;"> ${activationLink} </a>
                  
                  <br/><br/><br/>
                  
                  With regards, <br/>
                  Take-A-Vote Team <br/><br/>
                  
                  <span style="text-align: left; font-weight: 300; font-size: 0.9em; color: #253339">Please note, this email is automated. </span>
                </p>
                
              </div>`,
    };

    const res = await transport.sendMail(mailOptions);
  }
}
