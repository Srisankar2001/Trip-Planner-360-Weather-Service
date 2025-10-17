import { OnModuleInit } from '@nestjs/common';
import { WeatherDto } from './dto/weather.dto';
import { Weather } from './entity/weather.entity';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class WeatherService implements OnModuleInit {
    private readonly repo;
    private readonly configService;
    private delay;
    private fail_rate;
    constructor(repo: Repository<Weather>, configService: ConfigService);
    onModuleInit(): Promise<void>;
    getByDate(date: string): Promise<ResponseDto<WeatherDto[] | null>>;
    setDelay(delay: number): string;
}
