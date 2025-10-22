import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NaturalLanguageService } from './natural language.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, NaturalLanguageService],
})
export class AppModule {}
