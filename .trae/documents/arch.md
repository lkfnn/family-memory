## 1. Architecture Design
纯前端架构，使用HTML5、CSS3和JavaScript实现，采用科技酷炫的黑色背景风格，包含人物关系图谱、墓志铭展示和姓名选择祭奠功能。

```mermaid
graph TD
    A[HTML5] --> B[页面结构]
    C[CSS3] --> D[样式和动画]
    E[JavaScript] --> F[交互逻辑]
    G[Canvas/SVG] --> H[特效动画]
    B --> I[主页]
    B --> J[关系图谱]
    B --> K[墓志铭]
    B --> L[祭奠页面]
    D --> I
    D --> J
    D --> K
    D --> L
    F --> I
    F --> J
    F --> K
    F --> L
    H --> J
    H --> L
```

## 2. Technology Description
- 前端：HTML5 + CSS3 + JavaScript (Vanilla JS)
- 动画：CSS关键帧动画 + Canvas粒子效果 + SVG关系图谱
- 响应式：CSS媒体查询 + Grid/Flexbox布局
- 无需后端服务，纯静态页面

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 主页，展示墓碑信息和导航 |
| #family-tree | 人物关系图谱页面 |
| #epitaph | 墓志铭展示页面 |
| #memorial | 祭奠动画页面 |

## 4. File Structure
```
/workspace/
├── index.html              # 主页面
├── styles.css              # 样式文件
├── script.js               # JavaScript逻辑
└── assets/                 # 资源文件夹
    └── tombstone.jpg       # 墓碑图片
```

## 5. Core Components
### 5.1 HTML结构
- 主容器：包含四个主要页面
- 导航栏：固定在顶部或底部
- 关系图谱：SVG画布 + 节点连线
- 祭奠容器：Canvas粒子效果

### 5.2 CSS样式
- 颜色变量：霓虹色、深黑色系
- 霓虹动画：box-shadow发光动画
- 粒子效果：Canvas实现
- 媒体查询：手机、平板、桌面适配

### 5.3 JavaScript功能
- 页面切换和导航
- 关系图谱渲染和交互
- 打字机效果展示墓志铭
- 粒子系统动画
- 姓名选择和祭奠逻辑

## 6. Animation Implementation
### 6.1 霓虹灯光动画
```css
@keyframes neonPulse {
  0%, 100% { 
    box-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff;
  }
  50% { 
    box-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff;
  }
}
```

### 6.2 粒子系统
Canvas实现科技粒子流动效果，模拟数据流和全息投影

### 6.3 打字机效果
逐字显示墓志铭，带有光标闪烁动画

## 7. Data Model
### 7.1 墓碑信息
```javascript
const tombstoneData = {
  father: {
    name: "李府讳邻沣",
    birth: "1929年农历九月初十",
    death: "1996年正月廿八日"
  },
  mother: {
    name: "李太君淑芳",
    birth: "1929年农历腊月廿四",
    death: "2011年正月三十日"
  },
  erectedDate: "公元二零一四年农历正月三十日"
};
```

### 7.2 家族关系数据
```javascript
const familyTree = {
  generation1: [
    { id: 'father', name: '李邻沣', gender: 'male', birth: '1929', death: '1996', spouse: 'mother' },
    { id: 'mother', name: '李淑芳', gender: 'female', birth: '1929', death: '2011', spouse: 'father' }
  ],
  generation2: [
    { id: 'son1', name: '李嘉隆', gender: 'male', spouse: '媳妇1', parents: ['father', 'mother'] },
    { id: '媳妇1', name: '何青云', gender: 'female', spouse: 'son1' },
    { id: 'son2', name: '李嘉勇', gender: 'male', spouse: '媳妇2', parents: ['father', 'mother'] },
    { id: '媳妇2', name: '乔金莉', gender: 'female', spouse: 'son2' },
    { id: 'son3', name: '李嘉钧', gender: 'male', spouse: '媳妇3', parents: ['father', 'mother'] },
    { id: '媳妇3', name: '高剑芳', gender: 'female', spouse: 'son3' }
  ],
  generation3: [
    { id: 'grandson1', name: '李凯文', gender: 'male', parents: ['son1', '媳妇1'] },
    { id: 'grandson2', name: '李凯飞', gender: 'male', parents: ['son1', '媳妇1'] },
    { id: 'grandson3', name: '李众鑫', gender: 'male', parents: ['son2', '媳妇2'] },
    { id: 'granddaughter1', name: '李英姿', gender: 'female', parents: ['son2', '媳妇2'] },
    { id: 'granddaughter2', name: '张荣霞', gender: 'female', parents: ['son2', '媳妇2'] },
    { id: 'granddaughter3', name: '李凯丽', gender: 'female', parents: ['son3', '媳妇3'] },
    { id: 'granddaughter4', name: '李凯莹', gender: 'female', parents: ['son3', '媳妇3'] },
    { id: 'granddaughter5', name: '李璟阳', gender: 'female', parents: ['son3', '媳妇3'] }
  ],
  generation4: [
    { id: 'greatgrandson1', name: '曾春', gender: 'male', parents: ['grandson1'] },
    { id: 'greatgrandson2', name: '曾康', gender: 'male', parents: ['grandson2'] },
    { id: 'greatgranddaughter1', name: '曾雪', gender: 'female', parents: ['granddaughter1'] },
    { id: 'greatgrandson3', name: '曾志轩', gender: 'male', parents: ['grandson3'] }
  ]
};
```

### 7.3 墓志铭内容
```javascript
const epitaph = `
为人非父母，恶安知养育之恩。先父忠厚，亲友尽知。
母行贤淑，传芳邻，人皆赞。中医传乡邻，建贤淑医四十余载，
医术高超，财富丰盈。刚直刚正，嫉恶如仇，淡泊名利。
先父幼年丧母，艰辛行医，四十余载，始终一贯，死而后已。
享年虽七旬，随嗣继父，门内终生不辍，哺育吾辈，教育吾辈，
有定颖，一身俱艰辛，虽三岁丧父，随嗣继门，业兴隆，
母不育，吾年八龄，仍外不远游，秦晋两居，备受艰辛，
唯勤俭，身正及人，功德可歌，每忆愧泣，为彰祖风，刻石以记。
`;
```

### 7.4 辈分颜色配置
```javascript
const generationColors = {
  generation1: '#ff00ff',  // 霓虹紫 - 第一代
  generation2: '#00ffff',  // 霓虹蓝 - 第二代
  generation3: '#00ff00',  // 霓虹绿 - 第三代
  generation4: '#ffff00'   // 霓虹黄 - 第四代
};
```
