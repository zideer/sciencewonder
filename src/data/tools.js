/**
 * ScienceWonder · 互动科学工具元数据
 * 说明：所有工具都是教学示意模型，参数经过简化，不等同于精确的物理仿真。
 */

export const tools = [
  {
    slug: 'light-simulator',
    num: '01',
    title: '光的反射与折射模拟器',
    subtitle: '拖动角度，看光线在水面和镜面上「拐弯」',
    short: '光线模拟',
    tone: 'blue',
    toneClass: 'tone-blue',
    icon: 'prism',
    art: '/assets/images/tools/light-simulator.svg',
    grade: [4, 6],
    minutes: 10,
    tags: ['光', '反射', '折射', '折射率'],
    desc:
      '调整入射角与介质折射率，实时观察反射光线与折射光线的方向变化，验证「入射角等于反射角」以及斯涅尔定律。',
    learn: [
      '反射定律：入射角等于反射角，三线共面。',
      '光从光疏介质进入光密介质时，折射角小于入射角。',
      '折射率越大，光线偏折越明显。',
      '入射角增大到临界角时会发生全反射。',
    ],
    formula: 'n₁·sin θ₁ = n₂·sin θ₂',
    note: '模型使用理想平面界面与单一波长的光，忽略了界面粗糙度、多次反射和介质吸收。',
  },
  {
    slug: 'magnet-simulator',
    num: '02',
    title: '磁场探索模拟器',
    subtitle: '拖动磁铁，观察磁场线怎样「连」起来',
    short: '磁场示意',
    tone: 'coral',
    toneClass: 'tone-coral',
    icon: 'magnet',
    art: '/assets/images/tools/magnet-simulator.svg',
    grade: [3, 6],
    minutes: 12,
    tags: ['磁铁', '磁极', '磁场线'],
    desc:
      '拖动条形磁铁、翻转方向，观察磁场线的形状与方向，理解「同名磁极相斥、异名磁极相吸」和磁场的方向规定。',
    learn: [
      '磁体外部磁场线从 N 极出发、回到 S 极。',
      '磁场线的疏密表示磁场强弱。',
      '同名磁极相互排斥，异名磁极相互吸引。',
      '地球本身相当于一个大磁体，指南针因此能指示方向。',
    ],
    formula: '磁场方向 = 小磁针 N 极的指向',
    note: '这是教学示意模型：磁场线是用解析式绘制出的示意曲线，不是精确的磁场求解结果。',
  },
  {
    slug: 'lever-lab',
    num: '03',
    title: '杠杆平衡实验室',
    subtitle: '移动支点、加减重量，找出平衡的秘密',
    short: '杠杆平衡',
    tone: 'yellow',
    toneClass: 'tone-yellow',
    icon: 'lever',
    art: '/assets/images/tools/lever-lab.svg',
    grade: [4, 6],
    minutes: 12,
    tags: ['杠杆', '力矩', '平衡'],
    desc:
      '调整支点位置与两侧的力臂、重量，实时计算两侧力矩，观察杠杆是否平衡，验证杠杆平衡条件。',
    learn: [
      '力矩 = 力 × 力臂。',
      '杠杆平衡条件：F₁ × L₁ = F₂ × L₂。',
      '省力杠杆费距离，费力杠杆省距离。',
      '省力但不省功，这是所有简单机械的共同点。',
    ],
    formula: 'F₁ · L₁ = F₂ · L₂',
    note: '模型忽略横杆自身重量与支点摩擦。真实实验中，横杆的重心位置会影响平衡结果。',
  },
  {
    slug: 'density-lab',
    num: '04',
    title: '密度与浮沉实验室',
    subtitle: '改变质量和体积，让方块浮起来或沉下去',
    short: '密度浮沉',
    tone: 'green',
    toneClass: 'tone-green',
    icon: 'droplet',
    art: '/assets/images/tools/density-lab.svg',
    grade: [4, 6],
    minutes: 12,
    tags: ['密度', '浮力', '平均密度'],
    desc:
      '输入物体的质量、体积和液体的密度，实时计算物体密度与浮力，观察物体上浮、悬浮或下沉。',
    learn: [
      '密度 = 质量 ÷ 体积。',
      '物体密度小于液体时上浮，大于液体时下沉，相等时悬浮。',
      '浮力等于物体排开液体的重量。',
      '轮船能浮起来，靠的是把内部空气算进去后的「平均密度」。',
    ],
    formula: 'ρ = m ÷ V；F浮 = ρ液 · g · V排',
    note: '模型把物体当作均匀的立方体，忽略了物体形状对排液体积的影响，也未考虑液体表面张力。',
  },
  {
    slug: 'rainbow-lab',
    num: '05',
    title: '彩虹与光线模拟器',
    subtitle: '让一束白光穿过水滴，看见七种颜色',
    short: '光的色散',
    tone: 'purple',
    toneClass: 'tone-purple',
    icon: 'rainbow',
    art: '/assets/images/tools/rainbow-lab.svg',
    grade: [3, 6],
    minutes: 10,
    tags: ['色散', '彩虹', '波长'],
    desc:
      '调整入射角与观察角度，观察白光被棱镜或水滴分解成彩色光带，理解彩虹为什么总是红在外、紫在内。',
    learn: [
      '白光由不同颜色的光混合而成。',
      '不同波长的光在同一介质中折射率不同，这叫色散。',
      '紫光偏折最明显，红光偏折最小。',
      '彩虹是阳光在水滴中折射、反射、再折射形成的。',
    ],
    formula: '偏向角随波长减小而增大（正常色散）',
    note: '示意模型用固定折射率差表示色散，实际水在不同波长下的折射率变化是非线性的。',
  },
  {
    slug: 'experiment-designer',
    num: '06',
    title: '实验设计挑战',
    subtitle: '从问题到结论，做一份属于自己的实验方案',
    short: '实验设计',
    tone: 'orange',
    toneClass: 'tone-orange',
    icon: 'control',
    art: '/assets/images/tools/experiment-designer.svg',
    grade: [4, 6],
    minutes: 15,
    tags: ['变量', '对照', '实验设计'],
    desc:
      '按步骤选择实验问题、提出假设、确定自变量与控制变量、记录结果并得出结论，最后生成可保存的实验设计报告。',
    learn: [
      '好的实验问题应当具体、可以观察或测量。',
      '一次只改变一个自变量，其他条件尽量保持一致。',
      '设置对照组，才能排除其他解释。',
      '结论要基于数据，不能超出数据支持的范围。',
    ],
    formula: '自变量 → 因变量（控制其他变量不变）',
    note: '这是一个设计训练工具：它检查你的方案是否完整，但不能替代真实的实验操作与安全评估。',
  },
];

export const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t]));

export function getTool(slug) {
  return toolBySlug[slug] || null;
}