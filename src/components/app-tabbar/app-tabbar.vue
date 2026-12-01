<!--
  项目级组件（App Shell）：依赖本项目的 route / platform，不追求跨项目移植。
  底部导航（跨页共用，easycom 自动注册：<app-tabbar current="home" />）。

  为什么不用原生 tabBar：
  · 自绘才能与 HUD 座舱视觉（主色选中态 / 顶部发丝线 / 安全区）保持一致；
  · 本组件在 MP / H5 渲染同一套视觉，端差异只收在 services/platform 的 isMP。
  pages.json 仍保留 tabBar 配置（tab 页），所以切换走 uni.switchTab，
  页面栈与滚动位置由框架保留；原生栏的显隐：
  · 微信：pages.json 的 tabBar.custom = true，原生栏不渲染（custom-tab-bar 目录只放空壳）；
  · H5 / App：uni 原生 tabBar 会渲染，onMounted 里 uni.hideTabBar() 收掉，由本组件接管。

  用法：页面根部放一次，current 传当前页 key：home / mine。
  items 默认就是本模板的两个 tab；换 tab 数量时改这里 + services/route.js 的 TAB_PAGES
  + pages.json 的 tabBar.list（三处同步，见 rule-project-structure）。
-->
<template>
	<view class="tabbar">
		<view
			v-for="item in items"
			:key="item.key"
			class="tabbar__item"
			:class="{ 'tabbar__item--on': item.key === current }"
			hover-class="tabbar__item--hover"
			@click="onPick(item)"
		>
			<app-icon
				:name="item.icon"
				:color="item.key === current ? theme.success : theme.textMuted"
				size="21"
			/>
			<text class="tabbar__label" :class="{ 'tabbar__label--on': item.key === current }">
				{{ item.label }}
			</text>
		</view>
	</view>
</template>

<script setup>
import { onMounted } from 'vue';
import { theme } from '@/config/theme';
import { isMP } from '@/services/platform';
import { route, HOME_PAGE, MINE_PAGE } from '@/services/route';

const props = defineProps({
	// 当前页 key：home / mine
	current: { type: String, default: 'home' },
	// 默认 tab 集：与 pages.json 的 tabBar.list、TAB_PAGES 同步。
	// ⚠️ 必须内联在 default 工厂里：defineProps 会被编译器提升，引不到 setup 内的局部常量。
	// 覆盖默认 tab 集：[{ key, label, icon, page }]
	items: {
		type: Array,
		default: () => [
			{ key: 'home', label: '首页', icon: 'home', page: HOME_PAGE },
			{ key: 'mine', label: '我的', icon: 'account', page: MINE_PAGE }
		]
	}
});

onMounted(() => {
	// H5 / App 的 uni 原生 tabBar 会自己渲染一条，交给本组件后就收掉；
	// 微信端 pages.json 已开 custom，原生栏不渲染，不需要也不应该再调 hideTabBar。
	if (!isMP) {
		uni.hideTabBar({ animation: false, fail: () => {} });
	}
});

function onPick(item) {
	// 点当前 tab 不重复切换（switchTab 会重置页面滚动）
	if (item.key === props.current) return;
	route.tab(item.page);
}
</script>

<style lang="scss" scoped>
.tabbar {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: $z-bottom-bar;
	display: flex;
	align-items: center;
	box-sizing: border-box;
	padding-bottom: $safe-bottom;
	background-color: $bg-card;
	border-top: 1rpx solid $divider-color;
	box-shadow: $shadow-bottom-bar;
}

.tabbar__item {
	position: relative;
	flex: 1;
	/* 高度由 app-hud-page 的 --tabbar-height 统一提供，独立使用时回落 112rpx */
	height: var(--tabbar-height, 112rpx);
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.tabbar__item--hover {
	opacity: 0.78;
}

.tabbar__label {
	margin-top: 6rpx;
	font-size: 20rpx;
	line-height: 1;
	color: $text-muted;
}

.tabbar__item--on .tabbar__label {
	color: $color-success;
	font-weight: $fw-semibold;
}
</style>