// GoogleマップのURLを作る専用関数
export const getGoogleMapUrl = (address?: string, name?: string) => {
  const query = address || name;
  if (!query) return ""; // query という変数は「検索に使う言葉」
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`; // 最後の瞬間にエンコード「%E6%9D%B1...」する
};
