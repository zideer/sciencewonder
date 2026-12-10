/**
 * ScienceWonder · 今日科学发现
 * 每天一个「为什么」，把好奇心当作入口。
 */

export const dailyDiscoveries = [
  {
    slug: 'sky-blue',
    question: '为什么天空是蓝色的？',
    answer:
      '阳光里包含各种颜色的光，空气分子把波长短的蓝光散射得最厉害，于是我们抬头看到的到处都是被「弹」过来的蓝光。',
    tag: '光学',
    tone: 'blue',
    link: { type: 'principle', slug: 'why-sky-blue' },
  },
  {
    slug: 'ice-floats',
    question: '为什么冰会浮在水面上？',
    answer:
      '水结冰时分子被氢键排成六边形结构，中间留下空隙，体积变大、密度变小，所以冰比水「轻」一点。',
    tag: '物质',
    tone: 'blue',
    link: { type: 'principle', slug: 'why-ice-floats' },
  },
  {
    slug: 'magnet-iron',
    question: '为什么磁铁能吸住铁？',
    answer:
      '铁里的微小磁区会被磁铁「排队」，整块铁暂时变成磁体，于是被吸住。铜、铝、塑料没有这种表现。',
    tag: '磁学',
    tone: 'coral',
    link: { type: 'experiment', slug: 'magnet-exploration' },
  },
  {
    slug: 'rainbow',
    question: '彩虹是怎样形成的？',
    answer:
      '阳光进入雨滴后先折射、再在背面反射、出来时又折射一次，不同颜色的光偏折角度不同，就被「分开」排成了彩带。',
    tag: '光学',
    tone: 'purple',
    link: { type: 'experiment', slug: 'rainbow-prism' },
  },
  {
    slug: 'oil-floats',
    question: '为什么油会浮在水上？',
    answer:
      '油的密度比水小，同样体积的油比水轻。油还不溶于水，所以会聚成一层浮在表面。',
    tag: '密度',
    tone: 'yellow',
    link: { type: 'experiment', slug: 'density-layers' },
  },
  {
    slug: 'straw-drink',
    question: '用吸管为什么能喝到饮料？',
    answer:
      '不是嘴巴把饮料「拉」上来，而是吸气让管内气压变小，外界大气压把饮料压了上来。',
    tag: '大气压',
    tone: 'green',
    link: { type: 'experiment', slug: 'air-pressure' },
  },
  {
    slug: 'leaves-yellow',
    question: '秋天的叶子为什么会变黄？',
    answer:
      '叶绿素在低温下逐渐分解，原本被绿色盖住的黄色、橙色色素就显现出来。有些树的叶子则会变成红色。',
    tag: '植物',
    tone: 'orange',
    link: { type: 'experiment', slug: 'photosynthesis-elodea' },
  },
  {
    slug: 'mirror-reverse',
    question: '镜子里的字为什么是反的？',
    answer:
      '平面镜成像时，垂直于镜面的方向被「翻转」了。我们把它理解成左右相反，其实前后也反了。',
    tag: '光学',
    tone: 'blue',
    link: { type: 'experiment', slug: 'mirror-reflection' },
  },
  {
    slug: 'cold-metal',
    question: '为什么冬天摸铁比摸木头冷？',
    answer:
      '铁导热快，会迅速把手上的热量带走，所以感觉更冷。两者的温度其实一样，都是室温。',
    tag: '热学',
    tone: 'coral',
    link: { type: 'experiment', slug: 'insulation-test' },
  },
  {
    slug: 'round-bubble',
    question: '肥皂泡为什么是圆的？',
    answer:
      '表面张力会让液膜尽量缩小面积。同样体积下球形的表面积最小，所以泡泡自然趋向球形。',
    tag: '表面',
    tone: 'purple',
    link: { type: 'experiment', slug: 'bubble-shape' },
  },
  {
    slug: 'moon-phases',
    question: '月亮为什么有时弯有时圆？',
    answer:
      '月亮本身不发光，我们看到的是被太阳照亮的部分。月亮绕地球转动时，亮面朝向我们的角度不断改变，就出现了月相。',
    tag: '天文',
    tone: 'yellow',
    link: { type: 'experiment', slug: 'moon-phases' },
  },
  {
    slug: 'egg-float',
    question: '为什么鸡蛋在盐水里能浮起来？',
    answer:
      '加盐后水的密度变大，浮力变大。当盐水密度超过鸡蛋的平均密度时，鸡蛋就浮起来了。',
    tag: '浮力',
    tone: 'green',
    link: { type: 'experiment', slug: 'egg-float' },
  },
];

/** 按「一年中的第几天」取一条，保证同一天稳定显示同一条内容 */
export function dailyIndex(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const dayOfYear = Math.floor(diff / 86400000);
  return dayOfYear % dailyDiscoveries.length;
}

export function getDaily(date = new Date()) {
  return dailyDiscoveries[dailyIndex(date)];
}