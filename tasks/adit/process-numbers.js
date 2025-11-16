export const processNumber = (siku) => {
  let hasil = 1;
  for (let i = 0; i < siku.length; i++) {
    if (siku[i] % 2 !== 0) {
      hasil = hasil * siku[i];
    }
  }
  return hasil;
};
