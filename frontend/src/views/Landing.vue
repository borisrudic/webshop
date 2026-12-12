<template>
    <div class="landing">
        <p>Maturski rad</p>
        <div class="auth-options">
            <router-link class="login" to="/login">Loginuj se</router-link>
            <router-link class="register" to="/register">Registruj se</router-link>
        </div>
    </div>
</template>
<script>
export default {
    name: 'Landing',
    data() {
        return {}
    }
}
</script>

<style scoped>
.landing {
    padding: 15px;
}

.login {
    margin-right: 15px;
}

.auth-options {
    display: flex;
}
</style>