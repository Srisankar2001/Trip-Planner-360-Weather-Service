import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Weather {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  date: string;
  @Column()
  tempMin: number;
  @Column()
  tempMax: number;
  @Column()
  condition: string;
}
