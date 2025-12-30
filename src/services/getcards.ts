import cardsdata from "../data/cards.json";

export const getCards = async (page: number, limit: number) => {
  await new Promise((res) => setTimeout(res, 300)); // fake delay

  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    data: cardsdata.slice(start, end),
    total: cardsdata.length,
  };
};
