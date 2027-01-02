


export interface TagResponseDto {
  id: string;
  name: string;
  color: string | null;
  description?: string | null;
  createDate: Date;
  updateDate: Date;
}