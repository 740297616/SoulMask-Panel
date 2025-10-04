import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 引入Ant-Design组件
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Antd)  // 全局完整注册Ant-Design组件

app.mount('#app')
