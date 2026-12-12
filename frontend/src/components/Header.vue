<template>
    <a-page-header style="position: fixed; width: 100%; background: white; z-index: 1; border: 1px solid rgb(235, 237, 240)"
        title="WebShop" :sub-title="user.email">
        <template #extra>
            <div @click="logout" class="logout">Odjavi se</div>
        </template>
    </a-page-header>
</template>


<script>
import { defineComponent } from 'vue';

import { PageHeader } from 'ant-design-vue';

export default defineComponent({
    components: { APageHeader: PageHeader },
    name: "Header",
    data() {
        return {
            user: JSON.parse(localStorage.getItem('user'))
        }
    },
    methods: {
        logout() {
            localStorage.removeItem('user');
            this.$router.push({ path: '/' })
        }
    }
})
</script>

<style scoped>
.logout {
    cursor: pointer;
}
</style>
