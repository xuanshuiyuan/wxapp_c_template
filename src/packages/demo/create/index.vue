<!--
  新建 demo 记录（分包 packages/demo）—— 表单页参考实现。
  演示：表单校验、写接口 form POST、成功后展示 create 返回的 doc_preview_url、
       写 store/demo 供首页预览入口消费、分包页面跳转。

  ⚠️ 表单页壳用 app-hud-page 的 page-scroll（页面自身滚动），不要换成内部 scroll-view：
     键盘弹起时系统只会滚「页面」，内部 scroll-view 里的输入框在 iOS 上会被顶起 / 遮住
     （2026-11-30 真机反馈）。底部余量由壳内 spacer 写入的 --kb-height 垫出。
-->
<template>
	<app-hud-page title="新建 demo 记录" show-back page-scroll loading-mask>
		<!-- 创建成功：展示结果与文档预览入口 -->
		<view v-if="created" class="card create__done">
			<text class="t-h2">创建成功</text>
			<text class="t-desc create__done-desc">
				记录 #{{ created.id }} 已落库；下方链接是后端签发的短时效文档预览令牌（仅能打开这一份文档）。
			</text>
			<view class="create__done-actions">
				<app-button variant="primary" block @tap="openPreview">预览文档</app-button>
				<app-button variant="soft" block class="create__done-btn" @tap="backToList">返回列表</app-button>
			</view>
		</view>

		<!-- 表单：竖排字段走 app-field-block，input / textarea 统一走 app-input -->
		<view v-else class="card">
			<app-field-block label="名称" required class="create__field">
				<app-input
					v-model="form.name"
					:maxlength="64"
					placeholder="1-64 个字符，同用户下不可重名"
					@confirm="onSubmit"
				/>
			</app-field-block>
			<app-field-block label="备注" class="create__field">
				<app-input
					v-model="form.remark"
					multiline
					:maxlength="255"
					placeholder="选填，最多 255 字"
				/>
			</app-field-block>

			<app-button
				variant="primary"
				block
				:loading="submitting"
				class="create__submit"
				@tap="onSubmit"
			>
				{{ submitting ? '提交中…' : '创建' }}
			</app-button>
		</view>
	</app-hud-page>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { demoApi } from '@/api';
import { saveLastCreated } from '@/store/demo';
import { ensureLogin } from '@/services/session';
import { requireLogin, route, DEMO_WEBVIEW_PAGE, HOME_PAGE } from '@/services/route';
import { toast, withLoading } from '@/services/toast';
import { absoluteUrl } from '@/utils/url';
import { isApiError } from '@/services/http';

const form = reactive({ name: '', remark: '' });
const submitting = ref(false);
const created = ref(null);

// 键盘余量由 app-hud-page 的 page-scroll 模式接管（内部 spacer 写 --kb-height，
// 全端启用、零机型分支），页面不用再自己调 useKeyboardOffset。

// 深链/分享直接进入本页时也要先过登录门槛；否则用户填完表单提交才触发 40101
onShow(async () => {
	if (!(await ensureLogin())) requireLogin();
});

async function onSubmit() {
	if (submitting.value) return; // 双保险：按钮 in-flight + withLoading 托管
	const name = String(form.name || '').trim();
	if (!name) {
		toast('请输入名称');
		return;
	}
	submitting.value = true;
	try {
		await withLoading(async () => {
			const body = await demoApi.create({ name, remark: String(form.remark || '').trim() });
			const data = body.data || null;
			created.value = data;
			// create 响应只有 { id, doc_preview_url }，name 是本次提交的入参；
			// 首页「最近创建：」要显示名称，必须一起存
			if (data) saveLastCreated({ ...data, name });
		});
		toast('创建成功', 'success');
	} catch (e) {
		// 请求层默认已 toast（同名 51002、频控 40205 等由后端 msg 呈现）；guard 型忽略
		if (!isApiError(e) || e.type !== 'guard') console.error('[demo/create] 创建失败：', e);
	} finally {
		submitting.value = false;
	}
}

function openPreview() {
	const url = created.value && created.value.doc_preview_url;
	if (!url) {
		toast('本次创建没有返回预览链接');
		return;
	}
	route.to(DEMO_WEBVIEW_PAGE, { url: absoluteUrl(url) });
}

function backToList() {
	// 分包页返回主包 tab 页：route.back 会回到首页（栈里有），空栈则回落 HOME_PAGE
	route.back(HOME_PAGE);
}
</script>

<style lang="scss" scoped>
/* 页壳背景 / 底部键盘余量由 app-hud-page（page-scroll）接管；页面只留字段行距 */

.create__field {
	margin-bottom: $sp-5;
}

.create__submit {
	margin-top: $sp-6;
}

.create__done {
	padding: $sp-6;
}

.create__done-desc {
	display: block;
	margin-top: $sp-3;
}

.create__done-actions {
	margin-top: $sp-6;
}

.create__done-btn {
	margin-top: $sp-3;
}
</style>