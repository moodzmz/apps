export const getObjectParticle = (word: string) => {
  const lastCharacter = word.charCodeAt(word.length - 1);
  const hasFinalConsonant = (lastCharacter - 0xac00) % 28 !== 0;
  return hasFinalConsonant ? "을" : "를";
};
