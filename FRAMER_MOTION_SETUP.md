# Framer Motion 動畫集成完成

## 概述
已成功在 Life AI 網站的所有主要組件中集成 Framer Motion 動畫庫。

## 安裝的依賴
- **framer-motion**: ^11.0.3

## 動畫類型實現

### 1. **淡入效果 (Fade In)**
- 應用於所有標題和描述文本
- 使用 `fadeInVariants` 動畫變量
- 延遲時間: 0.2s - 0.4s

### 2. **滑動效果 (Slide)**
- **從上方滑入** (`slideInFromTopVariants`): Hero 標題
- **從左方滑入** (`slideInFromLeftVariants`): Features 圖片、Impact 視覺化
- **從右方滑入** (`slideInFromRightVariants`): Features 文本、Process 手機模型

### 3. **縮放效果 (Scale)**
- **scaleInVariants**: Hero 背景 Orb、Footer Logo
- **hoverScaleVariants**: Services 卡片圖標、Team 成員頭像

### 4. **交錯動畫 (Stagger)**
- **containerVariants**: 容器級別的交錯控制
- **itemVariants**: 子項目的順序動畫
- 應用於所有網格和列表組件
- 延遲時間: 0.1s (項目之間)

## 更新的組件

### 主要組件
1. **Hero.tsx** - 標題、副標題、按鈕動畫
2. **Features.tsx** - 卡片交錯、圖片滑動、文本滑動
3. **Services.tsx** - 服務卡片交錯、圖標懸停縮放
4. **Pricing.tsx** - 定價卡片交錯、功能列表動畫
5. **Team.tsx** - 團隊成員卡片交錯、頭像懸停效果
6. **Testimonials.tsx** - 推薦卡片交錯、星級動畫
7. **FAQ.tsx** - FAQ 項目交錯動畫
8. **Impact.tsx** - 指標卡片交錯、圖片滑動
9. **Process.tsx** - 流程步驟交錯、手機模型滑動
10. **Header.tsx** - Logo 和導航鏈接淡入、懸停縮放
11. **Quote.tsx** - 引言淡入效果
12. **WhyChooseUs.tsx** - 原因卡片交錯
13. **Comparison.tsx** - 比較表格行交錯
14. **Footer.tsx** - Footer 內容交錯、Logo 縮放

## 動畫配置

### 視口觸發 (Viewport Trigger)
所有動畫都使用 `whileInView` 和 `viewport={{ once: true }}`，確保：
- 動畫只在元素進入視口時觸發
- 動畫只播放一次
- 優化性能

### 過渡設置
- **標準持續時間**: 0.6s
- **緩動函數**: easeOut
- **延遲**: 根據組件位置 0.1s - 0.4s

## 動畫工具文件
**位置**: `src/utils/animations.ts`

包含以下預定義變量：
- `fadeInVariants` - 淡入
- `slideInFromTopVariants` - 從上方滑入
- `slideInFromBottomVariants` - 從下方滑入
- `slideInFromLeftVariants` - 從左方滑入
- `slideInFromRightVariants` - 從右方滑入
- `scaleInVariants` - 縮放進入
- `containerVariants` - 容器交錯
- `itemVariants` - 項目交錯
- `fadeInSlideUpVariants` - 淡入+滑動組合
- `fadeInScaleVariants` - 淡入+縮放組合
- `hoverScaleVariants` - 懸停縮放

## 使用方式

### 基本淡入動畫
```tsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeInVariants}
>
  Content
</motion.div>
```

### 交錯動畫
```tsx
<motion.div variants={containerVariants}>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

### 懸停效果
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click Me
</motion.button>
```

## 性能優化
- 使用 `viewport={{ once: true }}` 防止重複動畫
- 使用 `whileInView` 進行懶加載
- 合理使用 `transition` 延遲避免過度動畫
- 所有動畫都使用 GPU 加速的屬性 (opacity, transform)

## 開發服務器
運行以下命令啟動開發服務器：
```bash
npm run dev
```

服務器將在 `http://localhost:8080` 運行

## 構建
運行以下命令進行生產構建：
```bash
npm run build
```

## 下一步建議
1. 根據需要調整動畫時間和延遲
2. 測試不同設備上的動畫性能
3. 考慮添加 `prefers-reduced-motion` 媒體查詢以支持無障礙
4. 根據用戶反饋微調動畫效果
