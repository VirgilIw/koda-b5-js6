const data = { id: 1, meta: { author: "Jane", tags: ["js", "es6"] } };

const {
  id,
  meta: {
    author,
    tags: [first],
  },
} = data;

console.log(`id: ${id}, author: ${author}, tag: ${first}`);
