"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherService = void 0;
const common_1 = require("@nestjs/common");
const weather_dto_1 = require("./dto/weather.dto");
const typeorm_1 = require("@nestjs/typeorm");
const weather_entity_1 = require("./entity/weather.entity");
const typeorm_2 = require("typeorm");
const data_1 = require("./seed/data");
const config_1 = require("@nestjs/config");
const reponseDto_dto_1 = require("./dto/reponseDto.dto");
let WeatherService = class WeatherService {
    repo;
    configService;
    delay;
    fail_rate;
    constructor(repo, configService) {
        this.repo = repo;
        this.configService = configService;
        this.delay = this.configService.get('WEATHER_DELAY_MS') || 0;
        this.fail_rate = this.configService.get('WEATHER_FAIL_RATE') || 0;
    }
    async onModuleInit() {
        await this.repo.save(data_1.data);
    }
    async getByDate(date) {
        if (!date) {
            return new reponseDto_dto_1.ResponseDto(false, 'Missing required query parameters', null);
        }
        if (date.trim() === '') {
            return new reponseDto_dto_1.ResponseDto(false, 'Query parameters cannot be empty', null);
        }
        date = date.trim();
        const weatherList = [];
        const data = await this.repo.find();
        const [day, month, year] = date.split('-');
        for (let item of data) {
            if (Number(item.date.slice(0, 2)) >= Number(day) &&
                Number(item.date.slice(0, 2)) < Number(day) + 7)
                weatherList.push(new weather_dto_1.WeatherDto(item.date, item.tempMin, item.tempMax, item.condition));
            if (weatherList.length === 7)
                break;
        }
        return new reponseDto_dto_1.ResponseDto(true, 'Weather Fetched Successfully', weatherList);
    }
    setDelay(delay) {
        if (delay < 0) {
            return 'Delay must greater than 0';
        }
        else {
            this.delay = delay;
            return 'Delay setted successfully';
        }
    }
};
exports.WeatherService = WeatherService;
exports.WeatherService = WeatherService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(weather_entity_1.Weather)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], WeatherService);
//# sourceMappingURL=weather.service.js.map