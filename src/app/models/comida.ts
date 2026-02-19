export interface Comida {
  _id: string;
  name: string;
  img: string;
  type: string;
  price: number;
  ingredients: string[];
}

export type CreateComidaDto = Pick<Comida, 'name' | 'img' | 'type' | 'price' | 'ingredients'>;
export type UpdateComidaDto = Partial<CreateComidaDto>;

export interface ApiResponse {
  comidas: {
    info: {
      total: number;
      pages: number;
    };
    comidas: Comida[];
  };
}
