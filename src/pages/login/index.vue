<!--
  登录页（demo 登录 stub）。
  ⚠️ 模板后端只提供 POST /web/demo/login（form: user_id）→ { token, expires_in }，
     没有任何身份凭据。真实项目请替换 services/session.js 的 doLogin：
     微信小程序 = uni.login code → 后端 code2session；手机号 = getPhoneNumber code → 绑定接口。
     登录态存储、40005 静默重登、路由拦截这套骨架不需要改。
-->
<template>
	<!-- 页壳走 app-hud-page 页面滚动模式：navbar + 全局反馈 + 键盘余量（--kb-height）都由壳接管 -->
	<app-hud-page title="登录" page-scroll loading-mask>
		<view class="login__body">
			<view class="hud-frame">
				<view class="login__panel hud-panel">
					<text class="t-h2">{{ demoDisabled ? '未接入登录' : 'demo 登录' }}</text>
					<text v-if="demoDisabled" class="t-desc login__desc">
						生产环境已禁止 demo 登录。请先替换 services/session.js 的 doLogin() 为真实登录
						（微信 code2session / 手机号验证码）。
					</text>
					<template v-else>
						<text class="t-desc login__desc">
							输入任意正整数 user_id 即可签发登录态（模板后端 DevelopBypass 环境仍需签名头或 develop 头）。
						</text>

						<app-field-block label="user_id" class="login__field">
							<app-input
								v-model="userIdInput"
								type="number"
								placeholder="默认 1"
								@confirm="onLogin"
							/>
						</app-field-block>

						<app-button
							variant="primary"
							block
							:loading="submitting"
							class="login__cta"
							@tap="onLogin"
						>
							{{ submitting ? '登录中…' : '登录' }}
						</app-button>

						<text class="t-note login__foot">
							真实项目替换为微信 code2session / 手机号验证码；本页只是模板联调用的 stub。
						</text>
					</template>
				</view>
			</view>
		</view>
	</app-hud-page>
</template>

<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { isLogin } from '@/services/storage';
import { login, ensureLogin } from '@/services/session';
import { route, HOME_PAGE } from '@/services/route';
import { toast } from '@/services/toast';
import { isProd } from '@/config/env';

// 键盘余量由 app-hud-page 的 page-scroll 模式接管（内部 spacer 写 --kb-height）
const userIdInput = ref('1');
const submitting = ref(false);
// 生产环境 demo 登录被 session.doLogin 拒绝；UI 也不再展示输入框（fail-closed 双保险）
const demoDisabled = isProd;

// 已登录直接回首页；本地存过 user_id 但 token 还没换回来时，等静默登录一次再决定。
// 生产环境 demo 登录禁用，不再尝试静默重登（否则每次进页都白打一次失败请求）。
onShow(async () => {
	if (isLogin()) {
		route.relaunch(HOME_PAGE);
		return;
	}
	if (!demoDisabled && (await ensureLogin())) route.relaunch(HOME_PAGE);
});

async function onLogin() {
	if (demoDisabled) return;
	if (submitting.value) return; // 双保险：按钮 in-flight + 托管 loading
	const id = Number(userIdInput.value);
	if (!id || id < 1 || !Number.isInteger(id)) {
		toast('请输入正整数 user_id');
		return;
	}
	submitting.value = true;
	try {
		await login(id);
		// 不在跳转前 toast：登录页卸载会立即收起 toast；首页加载成功本身就是反馈
		// 清栈回首页：登录页不应留在页面栈里
		route.relaunch(HOME_PAGE);
	} catch (e) {
		// login 内部传了 toast:false，提示只出这一处
		toast(e.message || '登录失败，请重试');
	} finally {
		submitting.value = false;
	}
}
</script>

<style lang="scss" scoped>
/* 背景渐变 / 键盘余量由 app-hud-page（page-scroll）接管；页面只留内容排布 */

/* 壳 body 已给 sp-3 顶部内距，这里再补 sp-3 凑成原 sp-6 的开场 */
.login__body {
	padding-top: $sp-3;
}

.login__panel {
	padding: $sp-8 $sp-6;
}

.login__desc {
	display: block;
	margin-top: $sp-3;
}

.login__field {
	margin-top: $sp-8;
}

.login__cta {
	margin-top: $sp-6;
}

.login__foot {
	display: block;
	margin-top: $sp-4;
	text-align: center;
}
</style>