import { Injectable, OnModuleInit } from '@nestjs/common';
import { WeatherDto } from './dto/weather.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Weather } from './entity/weather.entity';
import { Repository } from 'typeorm';
import { data } from './seed/data';
import { ConfigService } from '@nestjs/config';
import { ResponseDto } from './dto/reponseDto.dto';

@Injectable()
export class WeatherService implements OnModuleInit {
  private delay: number;
  private fail_rate: number;
  constructor(
    @InjectRepository(Weather)
    private readonly repo: Repository<Weather>,
    private readonly configService: ConfigService,
  ) {
    this.delay = this.configService.get<number>('WEATHER_DELAY_MS') || 0;
    this.fail_rate = this.configService.get<number>('WEATHER_FAIL_RATE') || 0;
  }

  async onModuleInit() {
    await this.repo.save(data);
  }

  async getByDate(date: string): Promise<ResponseDto<WeatherDto[] | null>> {
    // if (Math.random() < this.fail_rate) {
    //   return new ResponseDto(false, 'ERROR', null);
    // }

    // await new Promise((resolve) => setTimeout(resolve, this.delay));

    if (!date) {
      return new ResponseDto(false, 'Missing required query parameters', null);
    }

    if (date.trim() === '') {
      return new ResponseDto(false, 'Query parameters cannot be empty', null);
    }

    date = date.trim();

    const weatherList: WeatherDto[] = [];

    const data = await this.repo.find();
    const [day, month, year] = date.split('-');
    for (let item of data) {
      if (
        Number(item.date.slice(0, 2)) >= Number(day) &&
        Number(item.date.slice(0, 2)) < Number(day) + 7
      )
        weatherList.push(
          new WeatherDto(item.date, item.tempMin, item.tempMax, item.condition),
        );

      if (weatherList.length === 7) break;
    }
    return new ResponseDto(true, 'Weather Fetched Successfully', weatherList);
  }

  setDelay(delay: number): string {
    if (delay < 0) {
      return 'Delay must greater than 0';
    } else {
      this.delay = delay;
      return 'Delay setted successfully';
    }
  }
}
