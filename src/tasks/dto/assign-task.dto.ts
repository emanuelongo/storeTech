import { IsArray, ArrayNotEmpty, IsNumber } from 'class-validator';

export class AssignTaskDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsNumber({}, { each: true })
  assigneeIds: number[];
}
