import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import { WeatherDto } from './dto/weather.dto';
import { WeatherService } from './weather.service';
import { ResponseDto } from './dto/reponseDto.dto';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}
  @Get()
  async getByDate(
    @Query('date') date: string,
  ): Promise<ResponseDto<WeatherDto[] | null>> {
    return this.weatherService.getByDate(date);
  }

  @Put()
  setDelay(@Body('delay') delay: number): string {
    return this.weatherService.setDelay(delay);
  }
}
