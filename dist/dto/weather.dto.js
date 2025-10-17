"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherDto = void 0;
class WeatherDto {
    date;
    tempMin;
    tempMax;
    condition;
    constructor(date, tempMin, tempMax, condition) {
        this.date = date;
        this.tempMin = tempMin;
        this.tempMax = tempMax;
        this.condition = condition;
    }
}
exports.WeatherDto = WeatherDto;
//# sourceMappingURL=weather.dto.js.map