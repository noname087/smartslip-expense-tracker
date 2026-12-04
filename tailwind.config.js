// Tailwind settings for index.html. The page uses the prebuilt tailwind.css;
// rebuild it after changing classes (a GitHub Action does this on every push):
//   npx tailwindcss@3.4.17 -i tailwind.input.css -o tailwind.css --minify
module.exports = {
  content: ['./index.html'],
  theme: { extend: {} },
};
