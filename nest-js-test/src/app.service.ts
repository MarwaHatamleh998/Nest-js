import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

 create(body: any) {
    return {
      message: "User created",
      data: body
    };
  }
  
}
