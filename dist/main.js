"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const weather_module_1 = require("./weather.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(weather_module_1.WeatherModule);
    await app.listen(3004);
}
bootstrap();
//# sourceMappingURL=main.js.map