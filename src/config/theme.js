// ---------------------------------------------------------------------------
// JS 侧的主题 token（R1 薄荷白 Mint Clean）。
//
// 存在的原因：u-icon / u-loading-icon 这类组件的 color 是 prop，只能传字符串，
// 读不到 SCSS 变量（common/css/theme.scss）。没有这个文件的话，色值就会散落在
// 各页面的模板里，改主色时必然漏几处。
//
// ⚠️ 这里的值必须与 common/css/theme.scss 保持一致，改颜色时两处一起改
//    （theme.scss 是唯一真源）。
// 样式表里请优先用 SCSS 变量或 base.scss 的原子类，不要 import 这个文件拼字符串。
// ---------------------------------------------------------------------------

export const theme = {
	// 主色三档 + 中浅 + 次级绿
	primary: '#12B981',
	primaryDark: '#0E8F68',
	primaryDeep: '#0B4F3C',
	primaryLight: '#EAFBF4',
	primaryMid: '#A7F3D0',
	secondary: '#34D399',
	// Hero CTA 专用深绿渐变（mint-clean.md 7.3）
	ctaStart: '#0F9A70',
	ctaEnd: '#0A5F47',

	// 数值强调
	accent: '#0E9C6C',
	accentSoft: '#E8FBF2',

	// 语义色（浅底 / 文字）
	success: '#0E9C6C',
	successLight: '#E8FBF2',
	successDark: '#0E9C6C',
	// warning 是暖橙告警，与 accent（数值强调）不是同一语义
	warning: '#F59E0B',
	warningLight: '#FFF5E4',
	warningDark: '#B87508',
	warningText: '#B87508',
	warningTextSoft: '#C08A3E',
	danger: '#D9534F',
	dangerLight: '#FDECEC',
	dangerDark: '#C0453E',
	info: '#3B82C4',
	infoLight: '#E8F7FF',
	infoDark: '#2F83B8',
	purple: '#6D5AC4',
	purpleLight: '#F0EDFB',
	tagWarmBg: '#FFF5E4',
	tagWarmFg: '#B87508',

	// 文字
	textTitle: '#12362C',
	textMain: '#2C3A34',
	textSub: '#6B8A7F',
	textMuted: '#93AFA4',
	textDisabled: '#C3D2CC',
	textInverse: '#ffffff',
	textOnYellow: '#FFFFFF', // 主色底上的文字（历史名）

	// 背景与填充
	bgPage: '#F7FBF9',
	bgCard: '#FFFFFF',
	bgFillWeak: '#F7FBF9',
	bgFillChip: '#F2F9F6',
	bgFillIcon: '#0B4F3C',
	bgFillIconSoft: '#EAFBF4',
	bgFillInverse: '#0B4F3C',
	bgHero: 'linear-gradient(150deg, #F1FCF6 0%, #DFF9ED 46%, #C9F4E1 100%)',
	bgStatBand: 'linear-gradient(135deg, #0B4F3C, #0A6E51)',
	bgHover: '#F2F9F6',
	// 导航栏 / tabBar / pages.json 窗口底色（三处同值）
	navSolid: '#FFFFFF',

	// 描边
	border: '#E4F1EB',
	divider: '#EFF7F3',
	borderHero: '#D3F1E4',
	lineChip: '#D3F1E4'
};

export default theme;