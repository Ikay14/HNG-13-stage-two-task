import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AppService } from './app.service';
import { NaturalLanguageService } from './natural language.service';
import { QueryStringsDto } from './dto/query.dto';

@Controller('strings')
export class AppController {
  constructor(
    private readonly stringsService: AppService,
    private readonly naturalLanguageService: NaturalLanguageService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body('value') value: string) {
    return this.stringsService.create(value);
  }

  @Get('filter-by-natural-language')
  filterByNaturalLanguage(@Query('query') query: string) {
    const parsedFilters = this.naturalLanguageService.parseQuery(query);
    const result = this.stringsService.findAll(parsedFilters);

    return {
      data: result.data,
      count: result.count,
      interpreted_query: {
        original: query,
        parsed_filters: parsedFilters,
      },
    };
  }

  @Get(':string_value')
  findOne(@Param('string_value') stringValue: string) {
    return this.stringsService.findOne(stringValue);
  }

  @Get()
  findAll(@Query() queryDto: QueryStringsDto) {
    return this.stringsService.findAll(queryDto);
  }

  @Delete(':string_value')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('string_value') stringValue: string) {
    this.stringsService.delete(stringValue);
  }
}