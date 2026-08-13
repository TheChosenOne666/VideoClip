/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 设计稿深色主题（docs/UI设计）：以视频播放器为中央工作台
        ink: '#0f172a',
      },
    },
  },
  plugins: [],
};
