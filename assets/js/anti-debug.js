/*
	gemxin.com — devtool 检测初始化

	检测到打开时只打印提示，不做其他操作。
*/
(function () {
	'use strict';

	function initAntiDebug() {
		if (typeof window.DisableDevtool !== 'function') { return; }

		window.DisableDevtool({
			md5: '',
			url: '',
			timeOutUrl: '',
			disableMenu: false,
			clearIntervalWhenDevOpenTrigger: false,
			/* 只提示、不破坏页面：默认回调会 window.close() 并跳转 404 */
			ondevtoolopen: function (type) {
				console.warn(`检测到开发者工具已打开 (type=${type})。`);
			}
		});
	}

	/* defer 脚本执行时 DOM 已就绪；仍做双保险，兼容被改为 async 的场景 */
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initAntiDebug);
	} else {
		initAntiDebug();
	}
})();
