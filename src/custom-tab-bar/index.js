// pages.json 的 tabBar.custom = true 后，微信会找 custom-tab-bar/index 组件。
// 本项目的可见 tabBar 由页面内的 <app-tabbar /> 自绘（MP / H5 同一套视觉），
// 所以这个原生组件只放空壳：占 0 高，不渲染任何东西。
Component({
	data: {},
	methods: {}
});