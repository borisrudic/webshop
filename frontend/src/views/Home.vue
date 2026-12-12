<template>
    <Header />
    <div class="content-container">
        <template v-if="!user.isAdmin">
            <Customer />
        </template>
        <template v-if="user.isAdmin">
            <Owner />
        </template>
    </div>
</template>

<script>
import { defineComponent } from 'vue';
import Header from '../components/Header.vue'
import Customer from '../components/Customer.vue';
import Owner from '../components/Owner.vue';


export default defineComponent({
    components: {
        Header,
        Customer,
        Owner
    },
    data() {
        return {
            user: JSON.parse(localStorage.getItem('user')),
        }
    },
})
</script>

<style scoped>
    .content-container {
        padding-top: 75px;
    }
</style>