import { createApp } from 'vue'
import { Button, Form, Input, List, message } from 'ant-design-vue'
import 'ant-design-vue/dist/antd.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
for (const component of [Button, Form, Input, List]) {
    app.use(component)
}
app.config.globalProperties.$message = message
app.use(router).mount('#app')
