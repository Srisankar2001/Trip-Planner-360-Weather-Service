export class WeatherDto {
  date: string;
  tempMin: number;
  tempMax: number;
  condition: string;
  constructor(
    date: string,
    tempMin: number,
    tempMax: number,
    condition: string,
  ) {
    this.date = date;
    this.tempMin = tempMin;
    this.tempMax = tempMax;
    this.condition = condition;
  }
}
