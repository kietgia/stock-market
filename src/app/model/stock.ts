export class Stock {
  constructor(
    public code: string,
    public name: string,
    public currentPrice: number,
    public previousPrice: number,
    public exchange: string,
    public isFavorite: boolean = false
  ) {}
}