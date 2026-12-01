const colors = require("tailwindcss/colors");

// 색은 두 단계로 관리합니다.
// 1) 팔레트: 브랜드·상태 색의 원본 스케일. 색상 자체를 바꾸려면 여기만 고치면 됩니다.
// 2) 의미 토큰: src/app/globals.css 의 CSS 변수. 라이트/다크 값이 거기서 정해지므로
//    컴포넌트에서는 dark: 접두사 없이 bg-surface, text-foreground 처럼 씁니다.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── 팔레트 ─────────────────────────────
        // 청량한 하늘색 계열 (VS Code 하늘색 #9CDCFE 는 다크 모드 링크색으로 globals.css 에 있음)
        primary: colors.sky,
        secondary: colors.blue,
        accent: colors.cyan,
        success: colors.green,
        warning: colors.yellow,
        danger: colors.red,
        neutral: colors.gray,

        // ── 의미 토큰 (globals.css) ────────────
        background: {
          DEFAULT: token("background"),
          subtle: token("background-subtle"),
          tint: token("background-tint"),
        },
        surface: {
          DEFAULT: token("surface"),
          muted: token("surface-muted"),
        },
        field: token("field"),
        muted: {
          DEFAULT: token("muted"),
          strong: token("muted-strong"),
          foreground: token("foreground-muted"),
        },
        foreground: {
          DEFAULT: token("foreground"),
          secondary: token("foreground-secondary"),
          muted: token("foreground-muted"),
          subtle: token("foreground-subtle"),
        },
        line: {
          DEFAULT: token("line"),
          strong: token("line-strong"),
          subtle: token("line-subtle"),
        },
        inverse: {
          DEFAULT: token("inverse"),
          hover: token("inverse-hover"),
          foreground: token("inverse-foreground"),
        },
        // 그라데이션 제목 글자
        brand: {
          DEFAULT: token("brand"),
          end: token("brand-end"),
        },
        link: {
          DEFAULT: token("link"),
          hover: token("link-hover"),
        },
        switch: token("switch"),
        ring: token("ring"),
        // 항상 어두운 배경(히어로, 푸터, 커버 이미지) 위의 글자
        "on-dark-muted": token("on-dark-muted"),
        footer: token("footer"),
        // 옅은 강조 배경 + 그 위 글자
        "primary-soft": { DEFAULT: "var(--primary-soft)", foreground: token("primary-soft-foreground") },
        "accent-soft": { DEFAULT: "var(--accent-soft)", foreground: token("accent-soft-foreground") },
        "success-soft": { DEFAULT: "var(--success-soft)", foreground: token("success-soft-foreground"), line: token("success-soft-line") },
        "warning-soft": { DEFAULT: "var(--warning-soft)", foreground: token("warning-soft-foreground") },
        "danger-soft": { DEFAULT: "var(--danger-soft)", foreground: token("danger-soft-foreground"), line: token("danger-soft-line") },
        "orange-soft": { DEFAULT: "var(--orange-soft)", foreground: token("orange-soft-foreground") },
        "danger-text": token("danger-text"),
        "warning-text": token("warning-text"),

        // shadcn/ui 컴포넌트(src/components/ui)가 기대하는 이름
        popover: { DEFAULT: token("surface"), foreground: token("foreground") },
      },
      borderColor: {
        DEFAULT: token("line"),
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "sans-serif",
        ],
      },
      animation: {
        "fade-in": "fade-in 1s ease-out forwards",
        "fade-in-2s": "fade-in 1s ease-out 2s forwards",
        "fade-in-3s": "fade-in 1s ease-out 3s forwards",
        "fade-in-bounce": "fade-in-bounce 2s infinite",
        "slide-in": "slideIn 0.5s ease-in-out",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-bounce": {
          "0%, 20%, 50%, 80%, 100%": {
            transform: "translateY(0)",
          },
          "40%": {
            transform: "translateY(-10px)",
          },
          "60%": {
            transform: "translateY(-5px)",
          },
        },
        slideIn: {
          "0%": { transform: "translateY(20px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
