<template>
    <div class="register">
        <a-form :model="formState" name="email" :label-col="{ span: 8 }" :wrapper-col="{ span: 16 }" autocomplete="off"
            @finish="onFinish">
            <a-form-item label="Email" name="email"
                :rules="[{ required: true, message: 'Molimo vas unesite ispravan email!', type: 'email' }]">
                <a-input v-model:value="formState.email" />
            </a-form-item>

            <a-form-item label="Password" name="password"
                :rules="[{ required: true, message: 'Molimo vas unesite sifru!' }]">
                <a-input-password v-model:value="formState.password" />
            </a-form-item>

            <a-form-item :wrapper-col="{ offset: 8, span: 16 }">
                <a-button style="width: 100%" type="primary" html-type="submit">Submit</a-button>
                <span>Imas nalog? </span><router-link to="/login">Prijavi se</router-link>
            </a-form-item>
        </a-form>
    </div>
</template>
<script lang="ts">
import { defineComponent, reactive } from 'vue';
import { useRouter } from 'vue-router'
import { register } from '../services/authService';
import { notification } from 'ant-design-vue';

export default defineComponent({
    setup() {
        const router = useRouter()

        const formState = reactive({
            email: '',
            password: '',
        });
        const onFinish = async (values: any) => {
            const user = await register(values.email, values.password)
            if (!user.error) {
                router.push({ path: '/login' })
                openSuccess()
            } else {
                alert(user.error)
            }
        };


        const openSuccess = () => {
            notification['success']({
                message: 'Uspešno ste se registrovali',
                description:
                    'Možete se ulogovati na sajt.',
            });
        };
        return {
            formState,
            onFinish,
        };
    },
});
</script>
<style scoped>
.register {
    width: 100%;
    max-width: 500px;
    margin: auto;
    padding-top: 80px;
}
</style>
