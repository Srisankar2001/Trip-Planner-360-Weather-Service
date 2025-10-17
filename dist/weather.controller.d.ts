import { WeatherDto } from './dto/weather.dto';
import { WeatherService } from './weather.service';
import { ResponseDto } from './dto/reponseDto.dto';
export declare class WeatherController {
    private readonly weatherService;
    constructor(weatherService: WeatherService);
    getByDate(date: string): Promise<ResponseDto<WeatherDto[] | null>>;
    setDelay(delay: number): string;
}
